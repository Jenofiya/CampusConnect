package com.campusconnect.backend.dto;

import java.time.LocalDateTime;

import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.StaffEventAssignment;

public class StaffEventAssignmentResponse {

    private Long id;

    private Long staffProfileId;
    private Long staffUserId;
    private String staffName;
    private String staffEmail;
    private String department;
    private String designation;

    private Long eventId;
    private String eventTitle;
    private String eventVenue;

    private AssignmentStatus status;

    private LocalDateTime assignedAt;
    private LocalDateTime updatedAt;

    public StaffEventAssignmentResponse(StaffEventAssignment assignment) {

        this.id = assignment.getId();

        if (assignment.getStaffProfile() != null) {

            this.staffProfileId = assignment.getStaffProfile().getId();
            this.department = assignment.getStaffProfile().getDepartment();
            this.designation = assignment.getStaffProfile().getDesignation();

            if (assignment.getStaffProfile().getUser() != null) {
                this.staffUserId = assignment.getStaffProfile().getUser().getId();
                this.staffName = assignment.getStaffProfile().getUser().getFullName();
                this.staffEmail = assignment.getStaffProfile().getUser().getEmail();
            }
        }

        if (assignment.getEvent() != null) {
            this.eventId = assignment.getEvent().getId();
            this.eventTitle = assignment.getEvent().getTitle();
            this.eventVenue = assignment.getEvent().getVenue();
        }

        this.status = assignment.getStatus();
        this.assignedAt = assignment.getAssignedAt();
        this.updatedAt = assignment.getUpdatedAt();
    }

    public Long getId() {
        return id;
    }

    public Long getStaffProfileId() {
        return staffProfileId;
    }

    public Long getStaffUserId() {
        return staffUserId;
    }

    public String getStaffName() {
        return staffName;
    }

    public String getStaffEmail() {
        return staffEmail;
    }

    public String getDepartment() {
        return department;
    }

    public String getDesignation() {
        return designation;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getEventTitle() {
        return eventTitle;
    }

    public String getEventVenue() {
        return eventVenue;
    }

    public AssignmentStatus getStatus() {
        return status;
    }

    public LocalDateTime getAssignedAt() {
        return assignedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}