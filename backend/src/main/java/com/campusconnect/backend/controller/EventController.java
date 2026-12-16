package com.campusconnect.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.campusconnect.backend.entity.Event;
import com.campusconnect.backend.service.EventService;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    // Get approved events
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getApprovedEvents());
    }

    // Get approved events
    @GetMapping("/approved")
    public ResponseEntity<List<Event>> getApprovedEvents() {
        return ResponseEntity.ok(eventService.getApprovedEvents());
    }

    // Get events created by the authenticated user
    @GetMapping("/my")
    public ResponseEntity<List<Event>> getMyEvents(
            Authentication authentication) {

        return ResponseEntity.ok(
                eventService.getMyEvents(authentication.getName())
        );
    }

    // Get event by ID
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                eventService.getEventById(id)
        );
    }

    // Get events by organizer
    @GetMapping("/organizer/{organizer}")
    public ResponseEntity<List<Event>> getEventsByOrganizer(
            @PathVariable String organizer) {

        return ResponseEntity.ok(
                eventService.getEventsByOrganizer(organizer)
        );
    }

    // Get events by creator role
    @GetMapping("/role/{role}")
    public ResponseEntity<List<Event>> getEventsByCreatorRole(
            @PathVariable String role) {

        return ResponseEntity.ok(
                eventService.getEventsByCreatorRole(role)
        );
    }

    // Get events by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Event>> getEventsByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                eventService.getEventsByCategory(category)
        );
    }

    // Create event
    @PostMapping
    public ResponseEntity<Event> createEvent(
            @RequestBody Event event,
            Authentication authentication) {

        Event createdEvent = eventService.createEvent(
                event,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdEvent);
    }

    // Update event
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long id,
            @RequestBody Event event,
            Authentication authentication) {

        return ResponseEntity.ok(
                eventService.updateEvent(
                        id,
                        event,
                        authentication.getName()
                )
        );
    }

    // Delete event
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(
            @PathVariable Long id,
            Authentication authentication) {

        eventService.deleteEvent(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}