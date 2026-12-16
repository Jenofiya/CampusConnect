package com.campusconnect.backend.repository;

import com.campusconnect.backend.entity.CampusVenue;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CampusVenueRepository
        extends JpaRepository<CampusVenue, Long> {

    Optional<CampusVenue> findByVenueName(String venueName);

    List<CampusVenue> findByAvailableTrue();

    List<CampusVenue> findByBuilding(String building);

    List<CampusVenue> findByCategoryIgnoreCase(String category);

    List<CampusVenue>
    findByVenueNameContainingIgnoreCaseOrBuildingContainingIgnoreCase(
            String venueName,
            String building);

    boolean existsByVenueName(String venueName);
}