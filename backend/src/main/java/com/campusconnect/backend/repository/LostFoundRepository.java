package com.campusconnect.backend.repository;

import com.campusconnect.backend.entity.LostFoundItem;
import com.campusconnect.backend.entity.LostFoundStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LostFoundRepository
        extends JpaRepository<LostFoundItem, Long> {

    // Get items by status
    List<LostFoundItem> findByStatusOrderByCreatedAtDesc(
            LostFoundStatus status
    );

    // Get items posted by a particular user
    List<LostFoundItem> findByPostedBy_IdOrderByCreatedAtDesc(
            Long userId
    );

    // Filter items by category
    List<LostFoundItem> findByCategoryIgnoreCase(
            String category
    );

    // Search items by name
    List<LostFoundItem> findByItemNameContainingIgnoreCase(
            String itemName
    );

    // Get items claimed by a particular user
    List<LostFoundItem> findByClaimedBy_Id(Long userId);
}