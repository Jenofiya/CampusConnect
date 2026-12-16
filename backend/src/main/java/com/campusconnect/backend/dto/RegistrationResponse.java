package com.campusconnect.backend.dto;

import java.time.LocalDateTime;

import com.campusconnect.backend.entity.Registration;
import com.campusconnect.backend.entity.RegistrationStatus;

public class RegistrationResponse {

    private Long id;
    private Long userId;
    private String studentName;
    private Long eventId;
    private String eventTitle;
    private RegistrationStatus status;
    private LocalDateTime registeredAt;

    public RegistrationResponse(Registration registration) {

        this.id = registration.getId();

        if (registration.getUser() != null) {
            this.userId = registration.getUser().getId();
            this.studentName = registration.getUser().getFullName();
        }

        if (registration.getEvent() != null) {
            this.eventId = registration.getEvent().getId();
            this.eventTitle = registration.getEvent().getTitle();
        }

        this.status = registration.getStatus();
        this.registeredAt = registration.getRegisteredAt();
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getStudentName() {
        return studentName;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getEventTitle() {
        return eventTitle;
    }

    public RegistrationStatus getStatus() {
        return status;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }
}