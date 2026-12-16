package com.campusconnect.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.campusconnect.backend.dto.StaffAssignmentRequest;
import com.campusconnect.backend.dto.StaffEventAssignmentResponse;
import com.campusconnect.backend.dto.StaffProfileResponse;
import com.campusconnect.backend.dto.StaffVerificationRequest;
import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.VerificationStatus;
import com.campusconnect.backend.service.StaffService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "http://localhost:5173")
public class StaffController {

    private final StaffService staffService;

    public StaffController(StaffService staffService) {
        this.staffService = staffService;
    }

    // Get all staff profiles (Admin)
    @GetMapping
    public ResponseEntity<List<StaffProfileResponse>> getAllStaffProfiles() {
        return ResponseEntity.ok(
                staffService.getAllStaffProfiles()
        );
    }

    // Get logged-in staff member's own profile
    @GetMapping("/profile/me")
    public ResponseEntity<StaffProfileResponse> getMyStaffProfile(
            Authentication authentication) {

        Long userId = getAuthenticatedUserId(authentication);

        return ResponseEntity.ok(
                staffService.getStaffProfile(userId)
        );
    }

    // Get staff profile by user ID (Admin)
    @GetMapping("/profile/{userId}")
    public ResponseEntity<StaffProfileResponse> getStaffProfile(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                staffService.getStaffProfile(userId)
        );
    }

    // Get staff by verification status (Admin)
    @GetMapping("/verification/{status}")
    public ResponseEntity<List<StaffProfileResponse>> getStaffByVerificationStatus(
            @PathVariable VerificationStatus status) {

        return ResponseEntity.ok(
                staffService.getStaffByVerificationStatus(status)
        );
    }

    // Verify or reject staff (Admin)
    @PutMapping("/verify/{staffProfileId}")
    public ResponseEntity<StaffProfileResponse> verifyStaff(
            @PathVariable Long staffProfileId,
            @Valid @RequestBody StaffVerificationRequest request) {

        return ResponseEntity.ok(
                staffService.verifyStaff(
                        staffProfileId,
                        request.getVerificationStatus()
                )
        );
    }

    // Assign verified staff to an event (Admin)
    @PostMapping("/assign")
    public ResponseEntity<StaffEventAssignmentResponse> assignStaffToEvent(
            @Valid @RequestBody StaffAssignmentRequest request) {

        return ResponseEntity.ok(
                staffService.assignStaffToEvent(request)
        );
    }

    // Get logged-in staff member's own assignments
    @GetMapping("/assignments/me")
    public ResponseEntity<List<StaffEventAssignmentResponse>> getMyAssignments(
            Authentication authentication) {

        return ResponseEntity.ok(
                staffService.getMyStaffAssignments(
                        authentication.getName()
                )
        );
    }

    // Get assignments for a particular staff member (Admin)
    @GetMapping("/assignments/staff/{staffProfileId}")
    public ResponseEntity<List<StaffEventAssignmentResponse>> getStaffAssignments(
            @PathVariable Long staffProfileId) {

        return ResponseEntity.ok(
                staffService.getStaffAssignments(staffProfileId)
        );
    }

    // Get assignments for an event (Admin)
    @GetMapping("/assignments/event/{eventId}")
    public ResponseEntity<List<StaffEventAssignmentResponse>> getEventAssignments(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                staffService.getEventAssignments(eventId)
        );
    }

    // Staff accepts or declines their own assignment
    @PutMapping("/assignments/{assignmentId}/respond")
    public ResponseEntity<StaffEventAssignmentResponse> respondToAssignment(
            @PathVariable Long assignmentId,
            @RequestParam AssignmentStatus status,
            Authentication authentication) {

        return ResponseEntity.ok(
                staffService.respondToMyAssignment(
                        assignmentId,
                        status,
                        authentication.getName()
                )
        );
    }

    // Staff completes their own accepted assignment
    @PutMapping("/assignments/{assignmentId}/complete")
    public ResponseEntity<StaffEventAssignmentResponse> completeAssignment(
            @PathVariable Long assignmentId,
            Authentication authentication) {

        return ResponseEntity.ok(
                staffService.completeMyAssignment(
                        assignmentId,
                        authentication.getName()
                )
        );
    }

    // Get authenticated user's database ID
    private Long getAuthenticatedUserId(Authentication authentication) {
        return staffService.getUserIdByEmail(authentication.getName());
    }
}