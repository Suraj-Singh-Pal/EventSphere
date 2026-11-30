package com.eventsphere.analytics.service;

import com.eventsphere.analytics.dto.TicketTypeAnalyticsResponse;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.ticket.entity.TicketType;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TicketTypeAnalyticsService {

    private final TicketTypeRepository ticketTypeRepository;
    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public TicketTypeAnalyticsService(
            TicketTypeRepository ticketTypeRepository,
            BookingRepository bookingRepository,
            EventRepository eventRepository,
            UserRepository userRepository
    ) {
        this.ticketTypeRepository = ticketTypeRepository;
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    public List<TicketTypeAnalyticsResponse> getTicketTypeAnalytics(
            String email,
            Long eventId
    ) {

        User organizer = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        if (!event.getOrganizer().getId().equals(organizer.getId())) {
            throw new IllegalArgumentException("You are not the organizer of this event");
        }

        List<TicketType> ticketTypes =
                ticketTypeRepository.findByEvent_IdOrderByIdAsc(eventId);

        return ticketTypes.stream()
                .map(ticketType -> {

                    BigDecimal revenue = bookingRepository
                            .sumRevenueByTicketTypeAndStatus(
                                    ticketType.getId(),
                                    BookingStatus.CONFIRMED
                            );

                    return new TicketTypeAnalyticsResponse(
                            ticketType.getId(),
                            ticketType.getName(),
                            ticketType.getPrice(),
                            (long) ticketType.getQuantity(),
                            (long) ticketType.getSoldCount(),
                            (long) (ticketType.getQuantity() - ticketType.getSoldCount()),
                            revenue
                    );
                })
                .toList();
    }
}