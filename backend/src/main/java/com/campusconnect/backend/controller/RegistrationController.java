package com.campusconnect.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.campusconnect.backend.dto.RegistrationRequest;
import com.campusconnect.backend.dto.RegistrationResponse;
import com.campusconnect.backend.service.RegistrationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping
    public ResponseEntity<RegistrationResponse> registerStudent(
            @Valid @RequestBody RegistrationRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                registrationService.registerStudent(
                        request,
                        authentication.getName()
                )
        );
    }

    @GetMapping("/me")
    public ResponseEntity<List<RegistrationResponse>> getMyRegistrations(
            Authentication authentication) {

        return ResponseEntity.ok(
                registrationService.getMyRegistrations(
                        authentication.getName()
                )
        );
    }

    @GetMapping("/student/{userId}")
    public ResponseEntity<List<RegistrationResponse>> getStudentRegistrations(
            @PathVariable Long userId,
            Authentication authentication) {

        return ResponseEntity.ok(
                registrationService.getStudentRegistrations(
                        userId,
                        authentication.getName()
                )
        );
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<RegistrationResponse>> getEventRegistrations(
            @PathVariable Long eventId,
            Authentication authentication) {

        return ResponseEntity.ok(
                registrationService.getEventRegistrations(
                        eventId,
                        authentication.getName()
                )
        );
    }

    @PutMapping("/{registrationId}/cancel")
    public ResponseEntity<RegistrationResponse> cancelRegistration(
            @PathVariable Long registrationId,
            Authentication authentication) {

        return ResponseEntity.ok(
                registrationService.cancelRegistration(
                        registrationId,
                        authentication.getName()
                )
        );
    }
}