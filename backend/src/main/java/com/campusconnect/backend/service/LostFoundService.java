package com.campusconnect.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.campusconnect.backend.dto.LostFoundItemResponse;
import com.campusconnect.backend.dto.LostFoundRequest;
import com.campusconnect.backend.entity.LostFoundItem;
import com.campusconnect.backend.entity.LostFoundStatus;
import com.campusconnect.backend.entity.Role;
import com.campusconnect.backend.entity.User;
import com.campusconnect.backend.repository.LostFoundRepository;
import com.campusconnect.backend.repository.UserRepository;

@Service
public class LostFoundService {

    private final LostFoundRepository lostFoundRepository;
    private final UserRepository userRepository;

    public LostFoundService(
            LostFoundRepository lostFoundRepository,
            UserRepository userRepository) {

        this.lostFoundRepository = lostFoundRepository;
        this.userRepository = userRepository;
    }

    // Create a lost or found item
    @Transactional
    public LostFoundItemResponse createItem(
            LostFoundRequest request,
            String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.STUDENT &&
                user.getRole() != Role.STAFF) {
            throw new RuntimeException(
                    "Only students and staff can post items");
        }

        if (request.getStatus() != LostFoundStatus.LOST &&
                request.getStatus() != LostFoundStatus.FOUND) {
            throw new RuntimeException(
                    "New items must have LOST or FOUND status");
        }

        LostFoundItem item = new LostFoundItem();

        item.setItemName(request.getItemName());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setDateOfIncident(request.getDateOfIncident());
        item.setStatus(request.getStatus());
        item.setPostedBy(user);
        item.setImageUrl(request.getImageUrl());

        return toResponse(lostFoundRepository.save(item));
    }

    // Get all publicly visible items
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> getAllItems() {

        return lostFoundRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get items by status
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> getItemsByStatus(
            LostFoundStatus status) {

        return lostFoundRepository
                .findByStatusOrderByCreatedAtDesc(status)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get items posted by a user
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> getItemsByUser(
            Long userId,
            String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.ADMIN &&
                !user.getId().equals(userId)) {
            throw new RuntimeException(
                    "You can only view your own posts");
        }

        return lostFoundRepository
                .findByPostedBy_IdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get items by category
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> getItemsByCategory(
            String category) {

        return lostFoundRepository
                .findByCategoryIgnoreCase(category)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Search items by name
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> searchItems(
            String keyword) {

        return lostFoundRepository
                .findByItemNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get item by ID
    @Transactional(readOnly = true)
    public LostFoundItemResponse getItemById(Long itemId) {

        return toResponse(findItemById(itemId));
    }

    // Update an item posted by the authenticated user
    @Transactional
    public LostFoundItemResponse updateItem(
            Long itemId,
            LostFoundRequest request,
            String email) {

        User user = getAuthenticatedUser(email);
        LostFoundItem item = findItemById(itemId);

        if (user.getRole() != Role.ADMIN &&
                !item.getPostedBy().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You can only update your own posts");
        }

        if (item.getStatus() == LostFoundStatus.CLAIMED ||
                item.getStatus() == LostFoundStatus.RECOVERED) {
            throw new RuntimeException(
                    "Claimed or recovered items cannot be edited");
        }

        if (request.getStatus() != LostFoundStatus.LOST &&
                request.getStatus() != LostFoundStatus.FOUND) {
            throw new RuntimeException("Invalid item status");
        }

        item.setItemName(request.getItemName());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setDateOfIncident(request.getDateOfIncident());
        item.setStatus(request.getStatus());
        item.setImageUrl(request.getImageUrl());

        return toResponse(lostFoundRepository.save(item));
    }

    // Delete an item posted by the authenticated user
    @Transactional
    public void deleteItem(Long itemId, String email) {

        User user = getAuthenticatedUser(email);
        LostFoundItem item = findItemById(itemId);

        if (user.getRole() != Role.ADMIN &&
                !item.getPostedBy().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You can only delete your own posts");
        }

        lostFoundRepository.delete(item);
    }

    // Claim a found item
    @Transactional
    public LostFoundItemResponse claimItem(
            Long itemId,
            String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.STUDENT &&
                user.getRole() != Role.STAFF) {
            throw new RuntimeException(
                    "Only students and staff can claim items");
        }

        LostFoundItem item = findItemById(itemId);

        if (item.getStatus() != LostFoundStatus.FOUND) {
            throw new RuntimeException(
                    "Only found items can be claimed");
        }

        if (item.getPostedBy().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You cannot claim an item you posted");
        }

        item.setClaimedBy(user);
        item.setStatus(LostFoundStatus.CLAIMED);

        return toResponse(lostFoundRepository.save(item));
    }

    // Get items claimed by the authenticated user
    @Transactional(readOnly = true)
    public List<LostFoundItemResponse> getClaimedItems(
            Long userId,
            String email) {

        User user = getAuthenticatedUser(email);

        if (user.getRole() != Role.ADMIN &&
                !user.getId().equals(userId)) {
            throw new RuntimeException(
                    "You can only view items claimed by you");
        }

        return lostFoundRepository.findByClaimedBy_Id(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Staff marks an item as recovered
    @Transactional
    public LostFoundItemResponse markAsRecovered(
            Long itemId,
            String email) {

        User staff = getAuthenticatedUser(email);

        if (staff.getRole() != Role.STAFF &&
                staff.getRole() != Role.ADMIN) {
            throw new RuntimeException(
                    "Only staff members can mark items as recovered");
        }

        LostFoundItem item = findItemById(itemId);

        if (item.getStatus() != LostFoundStatus.CLAIMED &&
                item.getStatus() != LostFoundStatus.LOST &&
                item.getStatus() != LostFoundStatus.FOUND) {
            throw new RuntimeException(
                    "This item is already recovered");
        }

        item.setStatus(LostFoundStatus.RECOVERED);

        return toResponse(lostFoundRepository.save(item));
    }

    // Find item entity internally
    private LostFoundItem findItemById(Long itemId) {

        return lostFoundRepository.findById(itemId)
                .orElseThrow(() ->
                        new RuntimeException("Item not found"));
    }

    // Convert entity into safe response DTO
    private LostFoundItemResponse toResponse(LostFoundItem item) {

        return new LostFoundItemResponse(item);
    }

    // Find authenticated user using JWT email
    private User getAuthenticatedUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Authenticated user not found"));
    }
}