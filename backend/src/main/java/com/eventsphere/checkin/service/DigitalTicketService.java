
package com.eventsphere.checkin.service;

import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.checkin.dto.DigitalTicketResponse;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.entity.DigitalTicket;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import com.eventsphere.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class DigitalTicketService {

    private final DigitalTicketRepository digitalTicketRepository;
    private final BookingRepository bookingRepository;

    public DigitalTicketService(
            DigitalTicketRepository digitalTicketRepository,
            BookingRepository bookingRepository
    ) {
        this.digitalTicketRepository = digitalTicketRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public DigitalTicketResponse generateTicket(Long bookingId, String userEmail) {

        Booking booking = bookingRepository
                .findByIdAndUser_Email(bookingId, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found"
                ));

        if (booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalStateException(
                    "Digital ticket can only be generated for confirmed bookings"
            );
        }

        DigitalTicket existingTicket = digitalTicketRepository
                .findByBooking_Id(bookingId)
                .orElse(null);

        if (existingTicket != null) {
            return toResponse(existingTicket);
        }

        DigitalTicket digitalTicket = new DigitalTicket(
                UUID.randomUUID().toString(),
                CheckInStatus.NOT_CHECKED_IN,
                booking
        );

        DigitalTicket savedTicket = digitalTicketRepository.save(digitalTicket);

        return toResponse(savedTicket);
    }

    @Transactional(readOnly = true)
    public List<DigitalTicketResponse> getMyTickets(String userEmail) {

        return digitalTicketRepository
                .findByBooking_User_Email(userEmail)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DigitalTicketResponse getMyTicketByBookingId(
            Long bookingId,
            String userEmail
    ) {

        DigitalTicket ticket = digitalTicketRepository
                .findByBooking_Id(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Digital ticket not found"
                ));

        if (!ticket.getBooking().getUser().getEmail().equals(userEmail)) {
            throw new ResourceNotFoundException(
                    "Digital ticket not found"
            );
        }

        return toResponse(ticket);
    }

    private DigitalTicketResponse toResponse(DigitalTicket ticket) {

        Booking booking = ticket.getBooking();

        return new DigitalTicketResponse(
                ticket.getId(),
                ticket.getTicketCode(),
                booking.getEvent().getTitle(),
                booking.getEvent().getVenue(),
                booking.getEvent().getCity(),
                booking.getEvent().getStartDateTime(),
                booking.getTicketType().getName(),
                booking.getQuantity(),
                ticket.getCheckInStatus(),
                ticket.getCheckedInAt(),
                booking.getId(),
                booking.getBookingReference(),
                ticket.getCreatedAt()
        );
    }
}
