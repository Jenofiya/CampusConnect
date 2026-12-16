package com.campusconnect.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class StaffAssignmentRequest {

    @NotNull(message = "Staff profile ID is required")
    @Positive(message = "Invalid staff profile ID")
    private Long staffProfileId;

    @NotNull(message = "Event ID is required")
    @Positive(message = "Invalid event ID")
    private Long eventId;

    public StaffAssignmentRequest() {
    }

    public Long getStaffProfileId() {
        return staffProfileId;
    }

    public void setStaffProfileId(Long staffProfileId) {
        this.staffProfileId = staffProfileId;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }
}