package com.eventsphere.checkin.service;

import com.eventsphere.checkin.dto.CheckInResponse;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.entity.DigitalTicket;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import com.eventsphere.common.exception.ResourceNotFoundException;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class CheckInService {

    private final DigitalTicketRepository digitalTicketRepository;
    private final EntityManager entityManager;

    public CheckInService(
            DigitalTicketRepository digitalTicketRepository,
            EntityManager entityManager
    ) {
        this.digitalTicketRepository = digitalTicketRepository;
        this.entityManager = entityManager;
    }

    @Transactional
    public CheckInResponse checkIn(
            String ticketCode,
            String organizerEmail
    ) {

        DigitalTicket existingTicket = digitalTicketRepository
                .findByTicketCode(ticketCode)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Digital ticket not found"
                ));

        DigitalTicket ticket = entityManager.find(
                DigitalTicket.class,
                existingTicket.getId(),
                LockModeType.PESSIMISTIC_WRITE
        );

        if (ticket == null) {
            throw new ResourceNotFoundException(
                    "Digital ticket not found"
            );
        }

        var booking = ticket.getBooking();
        var event = booking.getEvent();

        // Verify event ownership
        if (!event.getOrganizer().getEmail().equals(organizerEmail)) {
            throw new ResourceNotFoundException(
                    "Digital ticket not found"
            );
        }

        // Prevent duplicate check-in
        if (ticket.getCheckInStatus() == CheckInStatus.CHECKED_IN) {
            throw new IllegalStateException(
                    "Ticket has already been checked in"
            );
        }

        // Perform check-in
        ticket.setCheckInStatus(CheckInStatus.CHECKED_IN);
        ticket.setCheckedInAt(LocalDateTime.now());

        digitalTicketRepository.save(ticket);

        return new CheckInResponse(
                ticket.getId(),
                ticket.getTicketCode(),
                event.getTitle(),
                booking.getUser().getName(),
                booking.getUser().getEmail(),
                booking.getTicketType().getName(),
                booking.getQuantity(),
                ticket.getCheckInStatus().name(),
                ticket.getCheckedInAt(),
                booking.getId()
        );
    }
}