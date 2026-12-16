package com.campusconnect.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class RegistrationRequest {

    @NotNull(message = "Event ID is required")
    @Positive(message = "Invalid Event ID")
    private Long eventId;

    public RegistrationRequest() {
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }
}