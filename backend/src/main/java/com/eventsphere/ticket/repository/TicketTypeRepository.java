package com.eventsphere.ticket.repository;

import com.eventsphere.ticket.entity.TicketType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TicketTypeRepository extends JpaRepository<TicketType, Long> {

    List<TicketType> findByEvent_Id(Long eventId);

    List<TicketType> findByEvent_IdAndActiveTrue(Long eventId);

    Optional<TicketType> findByIdAndEvent_Id(Long ticketTypeId, Long eventId);
}