package com.campusconnect.backend.repository;

import com.campusconnect.backend.entity.Registration;
import com.campusconnect.backend.entity.RegistrationStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    Optional<Registration> findByUser_IdAndEvent_Id(Long userId, Long eventId);

    List<Registration> findByUser_IdOrderByRegisteredAtDesc(Long userId);

    List<Registration> findByEvent_Id(Long eventId);

    List<Registration> findByEvent_IdAndStatus(
            Long eventId,
            RegistrationStatus status
    );

    long countByEvent_IdAndStatus(
            Long eventId,
            RegistrationStatus status
    );
}