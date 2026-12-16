package com.campusconnect.backend.dto;

import java.time.LocalDateTime;

import com.campusconnect.backend.entity.StaffProfile;
import com.campusconnect.backend.entity.VerificationStatus;

public class StaffProfileResponse {

    private Long id;
    private Long userId;
    private String fullName;
    private String email;
    private String department;
    private String designation;
    private String employeeId;
    private VerificationStatus verificationStatus;
    private LocalDateTime verifiedAt;
    private LocalDateTime createdAt;

    public StaffProfileResponse(StaffProfile profile) {

        this.id = profile.getId();

        if (profile.getUser() != null) {
            this.userId = profile.getUser().getId();
            this.fullName = profile.getUser().getFullName();
            this.email = profile.getUser().getEmail();
        }

        this.department = profile.getDepartment();
        this.designation = profile.getDesignation();
        this.employeeId = profile.getEmployeeId();
        this.verificationStatus = profile.getVerificationStatus();
        this.verifiedAt = profile.getVerifiedAt();
        this.createdAt = profile.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getDepartment() {
        return department;
    }

    public String getDesignation() {
        return designation;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public VerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public LocalDateTime getVerifiedAt() {
        return verifiedAt;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}