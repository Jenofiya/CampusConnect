package com.campusconnect.backend.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.campusconnect.backend.dto.RegistrationRequest;
import com.campusconnect.backend.dto.RegistrationResponse;
import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.Event;
import com.campusconnect.backend.entity.Registration;
import com.campusconnect.backend.entity.RegistrationStatus;
import com.campusconnect.backend.entity.Role;
import com.campusconnect.backend.entity.User;
import com.campusconnect.backend.repository.EventRepository;
import com.campusconnect.backend.repository.RegistrationRepository;
import com.campusconnect.backend.repository.StaffEventAssignmentRepository;
import com.campusconnect.backend.repository.UserRepository;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final StaffEventAssignmentRepository assignmentRepository;

    public RegistrationService(
            RegistrationRepository registrationRepository,
            UserRepository userRepository,
            EventRepository eventRepository,
            StaffEventAssignmentRepository assignmentRepository) {

        this.registrationRepository = registrationRepository;
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.assignmentRepository = assignmentRepository;
    }

    // Register authenticated student
    @Transactional
    public RegistrationResponse registerStudent(
            RegistrationRequest request,
            String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.STUDENT) {
            throw new RuntimeException(
                    "Only students can register for events");
        }

        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (!"Approved".equalsIgnoreCase(event.getApprovalStatus())) {
            throw new RuntimeException("Event is not approved");
        }

        if (event.getDate() == null ||
                event.getDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Cannot register for past events");
        }

        int currentRegistrations = event.getRegistrations() == null
                ? 0 : event.getRegistrations();

        if (event.getCapacity() == null ||
                currentRegistrations >= event.getCapacity()) {
            throw new RuntimeException("Event registration is full");
        }

        Registration registration = registrationRepository
                .findByUser_IdAndEvent_Id(user.getId(), event.getId())
                .orElse(null);

        if (registration != null &&
                registration.getStatus() == RegistrationStatus.CONFIRMED) {
            throw new RuntimeException("Already registered for this event");
        }

        if (registration == null) {
            registration = new Registration();
            registration.setUser(user);
            registration.setEvent(event);
        }

        registration.setStatus(RegistrationStatus.CONFIRMED);

        event.setRegistrations(currentRegistrations + 1);

        if (event.getRegistrations() >= event.getCapacity()) {
            event.setStatus("Full");
        }

        eventRepository.save(event);

        Registration savedRegistration =
                registrationRepository.save(registration);

        return new RegistrationResponse(savedRegistration);
    }

    // Get logged-in student's registrations using JWT
    @Transactional(readOnly = true)
    public List<RegistrationResponse> getMyRegistrations(String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.STUDENT) {
            throw new RuntimeException(
                    "Only students can view their registrations");
        }

        return registrationRepository
                .findByUser_IdOrderByRegisteredAtDesc(user.getId())
                .stream()
                .map(RegistrationResponse::new)
                .toList();
    }

    // Get registrations belonging to a particular student
    @Transactional(readOnly = true)
    public List<RegistrationResponse> getStudentRegistrations(
            Long userId,
            String email) {

        User authenticatedUser = getAuthenticatedUser(email);

        if (authenticatedUser.getRole() != Role.ADMIN &&
                !authenticatedUser.getId().equals(userId)) {
            throw new RuntimeException(
                    "You cannot view another student's registrations");
        }

        if (authenticatedUser.getRole() != Role.STUDENT &&
                authenticatedUser.getRole() != Role.ADMIN) {
            throw new RuntimeException(
                    "You are not authorized to view student registrations");
        }

        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User not found");
        }

        return registrationRepository
                .findByUser_IdOrderByRegisteredAtDesc(userId)
                .stream()
                .map(RegistrationResponse::new)
                .toList();
    }

    // Get registrations for an event
    @Transactional(readOnly = true)
    public List<RegistrationResponse> getEventRegistrations(
            Long eventId,
            String email) {

        User user = getAuthenticatedUser(email);

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        boolean authorized = user.getRole() == Role.ADMIN;

        if (!authorized &&
                event.getCreatedBy() != null &&
                event.getCreatedBy().getEmail().equals(email)) {
            authorized = true;
        }

        if (!authorized && user.getRole() == Role.STAFF) {
            authorized = assignmentRepository
                    .existsByStaffProfile_User_EmailAndEvent_IdAndStatus(
                            email,
                            eventId,
                            AssignmentStatus.ACCEPTED);
        }

        if (!authorized) {
            throw new RuntimeException(
                    "You are not authorized to view registrations for this event");
        }

        return registrationRepository.findByEvent_Id(eventId)
                .stream()
                .map(RegistrationResponse::new)
                .toList();
    }

    // Cancel authenticated student's own registration
    @Transactional
    public RegistrationResponse cancelRegistration(
            Long registrationId,
            String email) {

        User user = getAuthenticatedUser(email);

        Registration registration = registrationRepository
                .findById(registrationId)
                .orElseThrow(() -> new RuntimeException(
                        "Registration not found"));

        if (user.getRole() != Role.ADMIN &&
                !registration.getUser().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You cannot cancel another student's registration");
        }

        if (user.getRole() != Role.STUDENT &&
                user.getRole() != Role.ADMIN) {
            throw new RuntimeException(
                    "You are not authorized to cancel registrations");
        }

        if (registration.getStatus() != RegistrationStatus.CONFIRMED) {
            throw new RuntimeException("Registration is not active");
        }

        registration.setStatus(RegistrationStatus.CANCELLED);

        Event event = registration.getEvent();

        int currentRegistrations = event.getRegistrations() == null
                ? 0 : event.getRegistrations();

        event.setRegistrations(Math.max(0, currentRegistrations - 1));

        if ("Full".equalsIgnoreCase(event.getStatus())) {
            event.setStatus("Open");
        }

        eventRepository.save(event);

        Registration savedRegistration =
                registrationRepository.save(registration);

        return new RegistrationResponse(savedRegistration);
    }

    private User getAuthenticatedUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException(
                        "Authenticated user not found"));
    }
}