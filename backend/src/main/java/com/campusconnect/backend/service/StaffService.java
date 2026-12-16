package com.campusconnect.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.campusconnect.backend.dto.StaffAssignmentRequest;
import com.campusconnect.backend.dto.StaffEventAssignmentResponse;
import com.campusconnect.backend.dto.StaffProfileResponse;
import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.Event;
import com.campusconnect.backend.entity.Role;
import com.campusconnect.backend.entity.StaffEventAssignment;
import com.campusconnect.backend.entity.StaffProfile;
import com.campusconnect.backend.entity.User;
import com.campusconnect.backend.entity.VerificationStatus;
import com.campusconnect.backend.repository.EventRepository;
import com.campusconnect.backend.repository.StaffEventAssignmentRepository;
import com.campusconnect.backend.repository.StaffProfileRepository;
import com.campusconnect.backend.repository.UserRepository;

@Service
public class StaffService {

    private final StaffProfileRepository staffProfileRepository;
    private final StaffEventAssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final EventRepository eventRepository;

    public StaffService(
            StaffProfileRepository staffProfileRepository,
            StaffEventAssignmentRepository assignmentRepository,
            UserRepository userRepository,
            EventRepository eventRepository) {

        this.staffProfileRepository = staffProfileRepository;
        this.assignmentRepository = assignmentRepository;
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
    }

    // Get all staff profiles (Admin)
    @Transactional(readOnly = true)
    public List<StaffProfileResponse> getAllStaffProfiles() {

        return staffProfileRepository.findAll()
                .stream()
                .map(StaffProfileResponse::new)
                .toList();
    }

    // Get staff profile by user ID
    @Transactional(readOnly = true)
    public StaffProfileResponse getStaffProfile(Long userId) {

        StaffProfile profile = staffProfileRepository
                .findByUser_Id(userId)
                .orElseThrow(() ->
                        new RuntimeException("Staff profile not found"));

        return new StaffProfileResponse(profile);
    }

    // Get user ID using authenticated email
    public Long getUserIdByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (user.getRole() != Role.STAFF) {
            throw new RuntimeException(
                    "Only staff members can access this profile");
        }

        return user.getId();
    }

    // Get staff members by verification status (Admin)
    @Transactional(readOnly = true)
    public List<StaffProfileResponse> getStaffByVerificationStatus(
            VerificationStatus status) {

        return staffProfileRepository
                .findByVerificationStatus(status)
                .stream()
                .map(StaffProfileResponse::new)
                .toList();
    }

    // Verify or reject staff profile (Admin)
    @Transactional
    public StaffProfileResponse verifyStaff(
            Long staffProfileId,
            VerificationStatus status) {

        if (status == null ||
                status == VerificationStatus.PENDING) {
            throw new RuntimeException(
                    "Select VERIFIED or REJECTED status");
        }

        StaffProfile profile = staffProfileRepository
                .findById(staffProfileId)
                .orElseThrow(() ->
                        new RuntimeException("Staff profile not found"));

        profile.setVerificationStatus(status);

        if (status == VerificationStatus.VERIFIED) {
            profile.setVerifiedAt(LocalDateTime.now());
        } else {
            profile.setVerifiedAt(null);
        }

        StaffProfile savedProfile =
                staffProfileRepository.save(profile);

        return new StaffProfileResponse(savedProfile);
    }

    // Assign verified staff member to an event (Admin)
    @Transactional
    public StaffEventAssignmentResponse assignStaffToEvent(
            StaffAssignmentRequest request) {

        StaffProfile profile = staffProfileRepository
                .findById(request.getStaffProfileId())
                .orElseThrow(() ->
                        new RuntimeException("Staff profile not found"));

        if (profile.getVerificationStatus()
                != VerificationStatus.VERIFIED) {

            throw new RuntimeException(
                    "Staff member must be verified before assignment");
        }

        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        if (assignmentRepository.existsByStaffProfile_IdAndEvent_Id(
                request.getStaffProfileId(),
                request.getEventId())) {

            throw new RuntimeException(
                    "Staff member is already assigned to this event");
        }

        StaffEventAssignment assignment =
                new StaffEventAssignment();

        assignment.setStaffProfile(profile);
        assignment.setEvent(event);
        assignment.setStatus(AssignmentStatus.PENDING);

        StaffEventAssignment savedAssignment =
                assignmentRepository.save(assignment);

        return new StaffEventAssignmentResponse(savedAssignment);
    }

    // Get assignments for a particular staff member (Admin)
    @Transactional(readOnly = true)
    public List<StaffEventAssignmentResponse> getStaffAssignments(
            Long staffProfileId) {

        return assignmentRepository
                .findByStaffProfile_Id(staffProfileId)
                .stream()
                .map(StaffEventAssignmentResponse::new)
                .toList();
    }

    // Get assignments belonging to the logged-in staff member
    @Transactional(readOnly = true)
    public List<StaffEventAssignmentResponse> getMyStaffAssignments(
            String email) {

        return assignmentRepository
                .findByStaffProfile_User_Email(email)
                .stream()
                .map(StaffEventAssignmentResponse::new)
                .toList();
    }

    // Get assignments for an event (Admin)
    @Transactional(readOnly = true)
    public List<StaffEventAssignmentResponse> getEventAssignments(
            Long eventId) {

        return assignmentRepository.findByEvent_Id(eventId)
                .stream()
                .map(StaffEventAssignmentResponse::new)
                .toList();
    }

    // Accept or decline assignment (Admin operation)
    @Transactional
    public StaffEventAssignmentResponse respondToAssignment(
            Long assignmentId,
            AssignmentStatus status) {

        if (status != AssignmentStatus.ACCEPTED &&
                status != AssignmentStatus.DECLINED) {

            throw new RuntimeException(
                    "Invalid assignment response");
        }

        StaffEventAssignment assignment =
                assignmentRepository.findById(assignmentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Assignment not found"));

        if (assignment.getStatus() != AssignmentStatus.PENDING) {
            throw new RuntimeException(
                    "This assignment has already been responded to");
        }

        assignment.setStatus(status);

        StaffEventAssignment savedAssignment =
                assignmentRepository.save(assignment);

        return new StaffEventAssignmentResponse(savedAssignment);
    }

    // Allow staff to respond only to their own assignments
    @Transactional
    public StaffEventAssignmentResponse respondToMyAssignment(
            Long assignmentId,
            AssignmentStatus status,
            String email) {

        if (status != AssignmentStatus.ACCEPTED &&
                status != AssignmentStatus.DECLINED) {

            throw new RuntimeException(
                    "Invalid assignment response");
        }

        StaffEventAssignment assignment = assignmentRepository
                .findByIdAndStaffProfile_User_Email(assignmentId, email)
                .orElseThrow(() ->
                        new RuntimeException("Assignment not found"));

        if (assignment.getStatus() != AssignmentStatus.PENDING) {
            throw new RuntimeException(
                    "This assignment has already been responded to");
        }

        assignment.setStatus(status);

        StaffEventAssignment savedAssignment =
                assignmentRepository.save(assignment);

        return new StaffEventAssignmentResponse(savedAssignment);
    }

    // Complete accepted assignment (Admin operation)
    @Transactional
    public StaffEventAssignmentResponse completeAssignment(
            Long assignmentId) {

        StaffEventAssignment assignment =
                assignmentRepository.findById(assignmentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Assignment not found"));

        if (assignment.getStatus() != AssignmentStatus.ACCEPTED) {
            throw new RuntimeException(
                    "Only accepted assignments can be completed");
        }

        assignment.setStatus(AssignmentStatus.COMPLETED);

        StaffEventAssignment savedAssignment =
                assignmentRepository.save(assignment);

        return new StaffEventAssignmentResponse(savedAssignment);
    }

    // Allow staff to complete only their own assignments
    @Transactional
    public StaffEventAssignmentResponse completeMyAssignment(
            Long assignmentId,
            String email) {

        StaffEventAssignment assignment = assignmentRepository
                .findByIdAndStaffProfile_User_Email(assignmentId, email)
                .orElseThrow(() ->
                        new RuntimeException("Assignment not found"));

        if (assignment.getStatus() != AssignmentStatus.ACCEPTED) {
            throw new RuntimeException(
                    "Only accepted assignments can be completed");
        }

        assignment.setStatus(AssignmentStatus.COMPLETED);

        StaffEventAssignment savedAssignment =
                assignmentRepository.save(assignment);

        return new StaffEventAssignmentResponse(savedAssignment);
    }
}