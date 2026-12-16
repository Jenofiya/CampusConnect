package com.campusconnect.backend.dto;

import com.campusconnect.backend.entity.VerificationStatus;
import jakarta.validation.constraints.NotNull;

public class StaffVerificationRequest {

    @NotNull(message = "Verification status is required")
    private VerificationStatus verificationStatus;

    public StaffVerificationRequest() {
    }

    public VerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(
            VerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }
}