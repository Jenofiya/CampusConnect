package com.campusconnect.backend.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.campusconnect.backend.entity.LostFoundItem;
import com.campusconnect.backend.entity.LostFoundStatus;

public class LostFoundItemResponse {

    private Long id;
    private String itemName;
    private String description;
    private String category;
    private String location;
    private LocalDate dateOfIncident;
    private LostFoundStatus status;
    private Long postedById;
    private String postedByName;
    private Long claimedById;
    private String claimedByName;
    private String imageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public LostFoundItemResponse(LostFoundItem item) {

        this.id = item.getId();
        this.itemName = item.getItemName();
        this.description = item.getDescription();
        this.category = item.getCategory();
        this.location = item.getLocation();
        this.dateOfIncident = item.getDateOfIncident();
        this.status = item.getStatus();

        if (item.getPostedBy() != null) {
            this.postedById = item.getPostedBy().getId();
            this.postedByName = item.getPostedBy().getFullName();
        }

        if (item.getClaimedBy() != null) {
            this.claimedById = item.getClaimedBy().getId();
            this.claimedByName = item.getClaimedBy().getFullName();
        }

        this.imageUrl = item.getImageUrl();
        this.createdAt = item.getCreatedAt();
        this.updatedAt = item.getUpdatedAt();
    }

    public Long getId() {
        return id;
    }

    public String getItemName() {
        return itemName;
    }

    public String getDescription() {
        return description;
    }

    public String getCategory() {
        return category;
    }

    public String getLocation() {
        return location;
    }

    public LocalDate getDateOfIncident() {
        return dateOfIncident;
    }

    public LostFoundStatus getStatus() {
        return status;
    }

    public Long getPostedById() {
        return postedById;
    }

    public String getPostedByName() {
        return postedByName;
    }

    public Long getClaimedById() {
        return claimedById;
    }

    public String getClaimedByName() {
        return claimedByName;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}