package com.eventsphere.ticket.repository;

import com.eventsphere.ticket.entity.TicketType;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TicketTypeRepository extends JpaRepository<TicketType, Long> {

    List<TicketType> findByEvent_Id(Long eventId);

    List<TicketType> findByEvent_IdAndActiveTrue(Long eventId);

    Optional<TicketType> findByIdAndEvent_Id(Long ticketTypeId, Long eventId);

    // Lock ticket row during booking
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT t FROM TicketType t WHERE t.id = :ticketId")
    Optional<TicketType> findByIdWithLock(
            @Param("ticketId") Long ticketId
    );

    List<TicketType> findByEvent_IdOrderByIdAsc(Long eventId);

}