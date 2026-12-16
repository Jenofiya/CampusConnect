package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.CampusVenueRequest;
import com.campusconnect.backend.entity.CampusVenue;
import com.campusconnect.backend.repository.CampusVenueRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CampusVenueService {

    private final CampusVenueRepository venueRepository;

    public CampusVenueService(CampusVenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    @Transactional
    public CampusVenue createVenue(CampusVenueRequest request) {

        if (venueRepository.existsByVenueName(request.getVenueName())) {
            throw new RuntimeException("Venue name already exists");
        }

        CampusVenue venue = new CampusVenue();

        venue.setVenueName(request.getVenueName());
        venue.setBuilding(request.getBuilding());
        venue.setDescription(request.getDescription());
        venue.setCapacity(request.getCapacity());
        venue.setFacilities(request.getFacilities());
        venue.setCategory(request.getCategory());
        venue.setLocationType(request.getLocationType());
        venue.setLatitude(request.getLatitude());
        venue.setLongitude(request.getLongitude());
        venue.setAvailable(true);

        return venueRepository.save(venue);
    }

    public List<CampusVenue> getAllVenues() {
        return venueRepository.findAll();
    }

    public List<CampusVenue> getAvailableVenues() {
        return venueRepository.findByAvailableTrue();
    }

    public CampusVenue getVenueById(Long venueId) {
        return venueRepository.findById(venueId)
                .orElseThrow(() ->
                        new RuntimeException("Campus venue not found"));
    }

    public List<CampusVenue> getVenuesByBuilding(String building) {
        return venueRepository.findByBuilding(building);
    }

    public List<CampusVenue> getVenuesByCategory(String category) {
        return venueRepository.findByCategoryIgnoreCase(category);
    }

    public List<CampusVenue> searchVenues(String query) {
        return venueRepository
                .findByVenueNameContainingIgnoreCaseOrBuildingContainingIgnoreCase(
                        query, query);
    }

    @Transactional
    public CampusVenue updateVenue(
            Long venueId,
            CampusVenueRequest request) {

        CampusVenue venue = getVenueById(venueId);

        venueRepository.findByVenueName(request.getVenueName())
                .ifPresent(existing -> {
                    if (!existing.getId().equals(venueId)) {
                        throw new RuntimeException("Venue name already exists");
                    }
                });

        venue.setVenueName(request.getVenueName());
        venue.setBuilding(request.getBuilding());
        venue.setDescription(request.getDescription());
        venue.setCapacity(request.getCapacity());
        venue.setFacilities(request.getFacilities());
        venue.setCategory(request.getCategory());
        venue.setLocationType(request.getLocationType());
        venue.setLatitude(request.getLatitude());
        venue.setLongitude(request.getLongitude());

        return venueRepository.save(venue);
    }

    @Transactional
    public CampusVenue updateVenueAvailability(
            Long venueId,
            Boolean available) {

        if (available == null) {
            throw new RuntimeException("Availability status is required");
        }

        CampusVenue venue = getVenueById(venueId);
        venue.setAvailable(available);

        return venueRepository.save(venue);
    }

    @Transactional
    public void deleteVenue(Long venueId) {
        CampusVenue venue = getVenueById(venueId);
        venueRepository.delete(venue);
    }
}