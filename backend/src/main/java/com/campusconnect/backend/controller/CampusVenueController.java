package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.CampusVenueRequest;
import com.campusconnect.backend.entity.CampusVenue;
import com.campusconnect.backend.service.CampusVenueService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/venues")
@CrossOrigin(origins = "http://localhost:5173")
public class CampusVenueController {

    private final CampusVenueService venueService;

    public CampusVenueController(CampusVenueService venueService) {
        this.venueService = venueService;
    }

    // Create a campus venue
    @PostMapping
    public ResponseEntity<CampusVenue> createVenue(
            @Valid @RequestBody CampusVenueRequest request) {

        return ResponseEntity.ok(
                venueService.createVenue(request)
        );
    }

    // Get all venues
    @GetMapping
    public ResponseEntity<List<CampusVenue>> getAllVenues() {
        return ResponseEntity.ok(venueService.getAllVenues());
    }

    // Get available venues
    @GetMapping("/available")
    public ResponseEntity<List<CampusVenue>> getAvailableVenues() {
        return ResponseEntity.ok(venueService.getAvailableVenues());
    }

    // Get venue by ID
    @GetMapping("/{venueId}")
    public ResponseEntity<CampusVenue> getVenueById(
            @PathVariable Long venueId) {

        return ResponseEntity.ok(
                venueService.getVenueById(venueId)
        );
    }

    // Get venues by building
    @GetMapping("/building/{building}")
    public ResponseEntity<List<CampusVenue>> getVenuesByBuilding(
            @PathVariable String building) {

        return ResponseEntity.ok(
                venueService.getVenuesByBuilding(building)
        );
    }

    // Update venue details
    @PutMapping("/{venueId}")
    public ResponseEntity<CampusVenue> updateVenue(
            @PathVariable Long venueId,
            @Valid @RequestBody CampusVenueRequest request) {

        return ResponseEntity.ok(
                venueService.updateVenue(venueId, request)
        );
    }

    // Activate or deactivate venue
    @PutMapping("/{venueId}/availability")
    public ResponseEntity<CampusVenue> updateVenueAvailability(
            @PathVariable Long venueId,
            @RequestParam Boolean available) {

        return ResponseEntity.ok(
                venueService.updateVenueAvailability(
                        venueId, available
                )
        );
    }

    // Delete venue
    @DeleteMapping("/{venueId}")
    public ResponseEntity<Void> deleteVenue(
            @PathVariable Long venueId) {

        venueService.deleteVenue(venueId);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/category/{category}")
public ResponseEntity<List<CampusVenue>> getVenuesByCategory(
        @PathVariable String category) {

    return ResponseEntity.ok(
            venueService.getVenuesByCategory(category)
    );
}

@GetMapping("/search")
public ResponseEntity<List<CampusVenue>> searchVenues(
        @RequestParam String query) {

    return ResponseEntity.ok(
            venueService.searchVenues(query)
    );
}
}