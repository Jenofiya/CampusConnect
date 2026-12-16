package com.campusconnect.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campusconnect.backend.entity.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Find events based on approval status
    List<Event> findByApprovalStatus(String approvalStatus);

    // Find events created by a particular organizer
    List<Event> findByOrganizer(String organizer);

    // Find events created by a particular role
    List<Event> findByCreatorRole(String creatorRole);

    // Find events by category
    List<Event> findByCategory(String category);

    // Find events created by a particular user
    List<Event> findByCreatedBy_Email(String email);

    // Find a specific event created by a particular user
    Optional<Event> findByIdAndCreatedBy_Email(Long id, String email);
}