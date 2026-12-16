package com.campusconnect.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campusconnect.backend.entity.AssignmentStatus;
import com.campusconnect.backend.entity.StaffEventAssignment;

@Repository
public interface StaffEventAssignmentRepository
        extends JpaRepository<StaffEventAssignment, Long> {

    List<StaffEventAssignment> findByStaffProfile_Id(Long staffProfileId);

    List<StaffEventAssignment> findByEvent_Id(Long eventId);

    Optional<StaffEventAssignment> findByStaffProfile_IdAndEvent_Id(
            Long staffProfileId,
            Long eventId
    );

    List<StaffEventAssignment> findByStaffProfile_IdAndStatus(
            Long staffProfileId,
            AssignmentStatus status
    );

    boolean existsByStaffProfile_IdAndEvent_Id(
            Long staffProfileId,
            Long eventId
    );
    
    List<StaffEventAssignment> findByStaffProfile_User_Email(String email);

Optional<StaffEventAssignment> findByIdAndStaffProfile_User_Email(
        Long assignmentId,
        String email
);

boolean existsByStaffProfile_User_EmailAndEvent_IdAndStatus(
        String email,
        Long eventId,
        AssignmentStatus status
);
}