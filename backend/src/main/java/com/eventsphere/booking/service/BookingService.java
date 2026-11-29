package com.eventsphere.booking.service;

import com.eventsphere.booking.dto.BookingRequest;
import com.eventsphere.booking.dto.BookingResponse;
import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.ticket.entity.TicketType;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.math.BigDecimal;
import java.util.UUID;
import com.eventsphere.common.exception.ResourceNotFoundException;
import com.eventsphere.notification.service.NotificationService;
import com.eventsphere.notification.entity.Notification;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final TicketTypeRepository ticketTypeRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public BookingService(
        BookingRepository bookingRepository,
        TicketTypeRepository ticketTypeRepository,
        EventRepository eventRepository,
        UserRepository userRepository,
        NotificationService notificationService
) {
    this.bookingRepository = bookingRepository;
    this.ticketTypeRepository = ticketTypeRepository;
    this.eventRepository = eventRepository;
    this.userRepository = userRepository;
    this.notificationService = notificationService;
}

    // Create a booking
    @Transactional
    public BookingResponse createBooking(
            BookingRequest request,
            String userEmail
    ) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "User not found"
                ));

        TicketType ticketType = ticketTypeRepository.findByIdWithLock(
        request.ticketTypeId()
).orElseThrow(() -> new ResourceNotFoundException(
        "Ticket type not found"
));

        Event event = eventRepository.findByIdAndStatus(
                ticketType.getEvent().getId(),
                EventStatus.PUBLISHED
        ).orElseThrow(() -> new IllegalArgumentException(
                "Published event not found"
        ));

        if (!ticketType.getActive()) {
            throw new IllegalStateException(
                    "This ticket type is inactive"
            );
        }

        if (request.quantity() > ticketType.getQuantity()
                - ticketType.getSoldCount()) {
            throw new IllegalStateException(
                    "Insufficient tickets available"
            );
        }

        // Calculate total amount
        BigDecimal totalAmount = ticketType.getPrice()
                .multiply(BigDecimal.valueOf(request.quantity()));

        // Reserve ticket inventory
        ticketType.setSoldCount(
                ticketType.getSoldCount() + request.quantity()
        );

        ticketTypeRepository.save(ticketType);

        // Create booking
        Booking booking = new Booking();

        booking.setBookingReference(
                UUID.randomUUID().toString()
        );

        booking.setQuantity(request.quantity());
        booking.setTotalAmount(totalAmount);
        booking.setStatus(BookingStatus.PENDING);
        booking.setUser(user);
        booking.setEvent(event);
        booking.setTicketType(ticketType);

        Booking savedBooking = bookingRepository.save(booking);

        notificationService.createNotification(
        user.getId(),
        "Booking Initiated",
        "Your booking for " + event.getTitle()
                + " has been initiated. Complete payment to confirm your booking."
);

        return toResponse(savedBooking);
    }

    // Get all bookings of the logged-in attendee
public List<BookingResponse> getMyBookings(String userEmail) {

    return bookingRepository.findByUser_Email(userEmail)
            .stream()
            .map(this::toResponse)
            .toList();
}

// Get a specific booking of the logged-in attendee
public BookingResponse getMyBookingById(
        Long bookingId,
        String userEmail
) {

    Booking booking = bookingRepository.findByIdAndUser_Email(
            bookingId, userEmail
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Booking not found"
    ));

    return toResponse(booking);
}

// Cancel a pending booking and restore ticket inventory
@Transactional
public BookingResponse cancelBooking(
        Long bookingId,
        String userEmail
) {

    Booking booking = bookingRepository.findByIdAndUserEmailWithLock(
            bookingId, userEmail
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Booking not found"
    ));

    if (booking.getStatus() != BookingStatus.PENDING) {
        throw new IllegalStateException(
                "Only pending bookings can be cancelled"
        );
    }

    TicketType ticketType = ticketTypeRepository.findByIdWithLock(
            booking.getTicketType().getId()
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Ticket type not found"
    ));

    // Restore inventory
    ticketType.setSoldCount(
            ticketType.getSoldCount() - booking.getQuantity()
    );

    ticketTypeRepository.save(ticketType);

    // Update booking status
    booking.setStatus(BookingStatus.CANCELLED);

    Booking cancelledBooking = bookingRepository.save(booking);

    return toResponse(cancelledBooking);
}

    // Convert booking entity to response DTO
    private BookingResponse toResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getBookingReference(),
                booking.getQuantity(),
                booking.getTotalAmount(),
                booking.getStatus(),
                booking.getEvent().getId(),
                booking.getEvent().getTitle(),
                booking.getTicketType().getId(),
                booking.getTicketType().getName(),
                booking.getCreatedAt()
        );
    }
}