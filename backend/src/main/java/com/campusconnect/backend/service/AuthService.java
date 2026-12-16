package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.AuthResponse;
import com.campusconnect.backend.dto.RegisterRequest;
import com.campusconnect.backend.dto.LoginRequest;

import com.campusconnect.backend.entity.Role;
import com.campusconnect.backend.entity.User;
import com.campusconnect.backend.entity.StaffProfile;
import com.campusconnect.backend.entity.VerificationStatus;

import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.repository.StaffProfileRepository;

import com.campusconnect.backend.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final StaffProfileRepository staffProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            StaffProfileRepository staffProfileRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.staffProfileRepository = staffProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // STUDENT AND STAFF REGISTRATION
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email is already registered");
        }

        String requestedRole = request.getRole();

        if (requestedRole == null ||
                (!requestedRole.equalsIgnoreCase("STUDENT") &&
                 !requestedRole.equalsIgnoreCase("STAFF"))) {

            throw new RuntimeException(
                    "Only Student and Staff registration is allowed");
        }

        Role role = Role.valueOf(
                requestedRole.trim().toUpperCase());

        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        User savedUser = userRepository.save(user);

        // Create staff profile automatically
        if (role == Role.STAFF) {

            if (request.getDepartment() == null ||
                    request.getDepartment().isBlank() ||
                    request.getDesignation() == null ||
                    request.getDesignation().isBlank()) {

                throw new RuntimeException(
                        "Department and designation are required for staff");
            }

            String employeeId = request.getEmployeeId();

            if (employeeId != null && !employeeId.isBlank()) {

                employeeId = employeeId.trim();

                if (staffProfileRepository.existsByEmployeeId(employeeId)) {
                    throw new RuntimeException(
                            "Employee ID is already registered");
                }

            } else {
                employeeId = null;
            }

            StaffProfile profile = new StaffProfile();

            profile.setUser(savedUser);
            profile.setDepartment(request.getDepartment().trim());
            profile.setDesignation(request.getDesignation().trim());
            profile.setEmployeeId(employeeId);
            profile.setVerificationStatus(VerificationStatus.PENDING);

            staffProfileRepository.save(profile);
        }

        String message = role == Role.STAFF
                ? "Staff registration successful. Awaiting verification."
                : "Student registration successful.";

        return new AuthResponse(
                message,
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole().name(),
                null,
                savedUser.getId()
        );
    }

    // STUDENT AND VERIFIED STAFF LOGIN
    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid email or password");
        }

        // Admin login will be configured separately
        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException(
                    "Admin login is handled separately");
        }

        // Check staff verification
        if (user.getRole() == Role.STAFF) {

            StaffProfile profile = staffProfileRepository
                    .findByUser_Id(user.getId())
                    .orElseThrow(() ->
                            new RuntimeException("Staff profile not found"));

            if (profile.getVerificationStatus()
                    != VerificationStatus.VERIFIED) {

                throw new RuntimeException(
                        "Your staff account is awaiting verification");
            }
        }

        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new AuthResponse(
                "Login successful",
                user.getFullName(),
                user.getEmail(),
                user.getRole().name(),
                token,
                user.getId()
        );
    }
}