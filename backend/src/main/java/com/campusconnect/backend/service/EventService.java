package com.campusconnect.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.Event;
import com.campusconnect.backend.entity.Role;
import com.campusconnect.backend.entity.User;
import com.campusconnect.backend.repository.EventRepository;
import com.campusconnect.backend.repository.StaffEventAssignmentRepository;
import com.campusconnect.backend.repository.UserRepository;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final StaffEventAssignmentRepository assignmentRepository;

    public EventService(
            EventRepository eventRepository,
            UserRepository userRepository,
            StaffEventAssignmentRepository assignmentRepository) {

        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.assignmentRepository = assignmentRepository;
    }

    // Get all events
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // Get event by ID
    public Event getEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found with ID: " + id));
    }

    // Get approved events
    public List<Event> getApprovedEvents() {
        return eventRepository.findByApprovalStatus("Approved");
    }

    // Get events by organizer
    public List<Event> getEventsByOrganizer(String organizer) {
        return eventRepository.findByOrganizer(organizer);
    }

    // Get events by creator role
    public List<Event> getEventsByCreatorRole(String creatorRole) {
        return eventRepository.findByCreatorRole(creatorRole);
    }

    // Get events by category
    public List<Event> getEventsByCategory(String category) {
        return eventRepository.findByCategory(category);
    }

    // Get events created by the authenticated user
    public List<Event> getMyEvents(String email) {
        return eventRepository.findByCreatedBy_Email(email);
    }

    // Create event using authenticated user
    @Transactional
    public Event createEvent(Event event, String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.STUDENT &&
                user.getRole() != Role.STAFF) {
            throw new RuntimeException(
                    "Only students and staff can create events"
            );
        }

        event.setCreatedBy(user);
        event.setCreatorRole(user.getRole().name());

        // Approval must be performed separately
        event.setApprovalStatus("Pending");

        event.setRegistrations(0);
        event.setStatus("Open");

        return eventRepository.save(event);
    }

    // Update event with ownership verification
    @Transactional
    public Event updateEvent(Long id, Event updatedEvent, String email) {

        Event existingEvent = getEventById(id);

        verifyEventAccess(existingEvent, email);

        existingEvent.setTitle(updatedEvent.getTitle());
        existingEvent.setDescription(updatedEvent.getDescription());
        existingEvent.setCategory(updatedEvent.getCategory());
        existingEvent.setDate(updatedEvent.getDate());
        existingEvent.setStartTime(updatedEvent.getStartTime());
        existingEvent.setEndTime(updatedEvent.getEndTime());
        existingEvent.setVenue(updatedEvent.getVenue());
        existingEvent.setOrganizer(updatedEvent.getOrganizer());
        existingEvent.setCapacity(updatedEvent.getCapacity());
        existingEvent.setBrochureName(updatedEvent.getBrochureName());
        existingEvent.setBrochureUrl(updatedEvent.getBrochureUrl());

        // Do not allow users to modify these protected fields:
        // createdBy, creatorRole, approvalStatus, registrations.

        return eventRepository.save(existingEvent);
    }

    // Delete event with ownership verification
    @Transactional
    public void deleteEvent(Long id, String email) {

        Event event = getEventById(id);

        verifyEventAccess(event, email);

        eventRepository.delete(event);
    }

    // Get authenticated user
    private User getAuthenticatedUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Authenticated user not found"));
    }

    // Verify whether the user can manage an event
    private void verifyEventAccess(Event event, String email) {

        User user = getAuthenticatedUser(email);

        // Admin can manage all events
        if (user.getRole() == Role.ADMIN) {
            return;
        }

        // Event creator can manage their own event
        if (event.getCreatedBy() != null &&
                event.getCreatedBy().getEmail().equals(email)) {
            return;
        }

        // Staff can manage events assigned to them
        // only after accepting the assignment
        if (user.getRole() == Role.STAFF) {

            boolean assigned = assignmentRepository
                    .existsByStaffProfile_User_EmailAndEvent_IdAndStatus(
                            email,
                            event.getId(),
                            AssignmentStatus.ACCEPTED
                    );

            if (assigned) {
                return;
            }
        }

        throw new RuntimeException(
                "You do not have permission to manage this event"
        );
    }
}