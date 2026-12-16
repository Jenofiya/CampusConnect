package com.campusconnect.backend.repository;

import com.campusconnect.backend.entity.StaffProfile;
import com.campusconnect.backend.entity.VerificationStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StaffProfileRepository
        extends JpaRepository<StaffProfile, Long> {

    Optional<StaffProfile> findByUser_Id(Long userId);

    List<StaffProfile> findByVerificationStatus(
            VerificationStatus verificationStatus
    );

    boolean existsByEmployeeId(String employeeId);
}