package com.campusconnect.backend.controller;

import java.util.List;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.campusconnect.backend.dto.LostFoundItemResponse;
import com.campusconnect.backend.dto.LostFoundRequest;
import com.campusconnect.backend.entity.LostFoundStatus;
import com.campusconnect.backend.service.LostFoundService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/lost-found")
@CrossOrigin(origins = "http://localhost:5173")
public class LostFoundController {

    private final LostFoundService lostFoundService;

    public LostFoundController(LostFoundService lostFoundService) {
        this.lostFoundService = lostFoundService;
    }

    // Create a lost or found item
    @PostMapping
    public ResponseEntity<LostFoundItemResponse> createItem(
            @Valid @RequestBody LostFoundRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.createItem(
                        request,
                        authentication.getName()
                )
        );
    }

    // Get all items
    @GetMapping
    public ResponseEntity<List<LostFoundItemResponse>> getAllItems() {

        return ResponseEntity.ok(
                lostFoundService.getAllItems()
        );
    }

    // Get items by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<LostFoundItemResponse>> getItemsByStatus(
            @PathVariable LostFoundStatus status) {

        return ResponseEntity.ok(
                lostFoundService.getItemsByStatus(status)
        );
    }

    // Get items posted by a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<LostFoundItemResponse>> getItemsByUser(
            @PathVariable Long userId,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.getItemsByUser(
                        userId,
                        authentication.getName()
                )
        );
    }

    // Get items by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<LostFoundItemResponse>> getItemsByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                lostFoundService.getItemsByCategory(category)
        );
    }

    // Search items
    @GetMapping("/search")
    public ResponseEntity<List<LostFoundItemResponse>> searchItems(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                lostFoundService.searchItems(keyword)
        );
    }

    // Get item by ID
    @GetMapping("/{itemId}")
    public ResponseEntity<LostFoundItemResponse> getItemById(
            @PathVariable Long itemId) {

        return ResponseEntity.ok(
                lostFoundService.getItemById(itemId)
        );
    }

    // Update an item
    @PutMapping("/{itemId}")
    public ResponseEntity<LostFoundItemResponse> updateItem(
            @PathVariable Long itemId,
            @Valid @RequestBody LostFoundRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.updateItem(
                        itemId,
                        request,
                        authentication.getName()
                )
        );
    }

    // Delete an item
    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> deleteItem(
            @PathVariable Long itemId,
            Authentication authentication) {

        lostFoundService.deleteItem(
                itemId,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    // Claim a found item
    @PutMapping("/{itemId}/claim")
    public ResponseEntity<LostFoundItemResponse> claimItem(
            @PathVariable Long itemId,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.claimItem(
                        itemId,
                        authentication.getName()
                )
        );
    }

    // Get items claimed by a user
    @GetMapping("/claimed/{userId}")
    public ResponseEntity<List<LostFoundItemResponse>> getClaimedItems(
            @PathVariable Long userId,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.getClaimedItems(
                        userId,
                        authentication.getName()
                )
        );
    }

    // Staff marks an item as recovered
    @PutMapping("/{itemId}/recover")
    public ResponseEntity<LostFoundItemResponse> markAsRecovered(
            @PathVariable Long itemId,
            Authentication authentication) {

        return ResponseEntity.ok(
                lostFoundService.markAsRecovered(
                        itemId,
                        authentication.getName()
                )
        );
    }
}