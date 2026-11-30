package com.eventsphere.analytics.service;

import com.eventsphere.analytics.dto.EventAnalyticsResponse;
import com.eventsphere.analytics.repository.EventAnalyticsRepository;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.eventsphere.analytics.dto.DailyBookingAnalyticsResponse;
import java.time.LocalDate;
import java.util.Map;
import java.util.List;
import java.util.stream.Collectors;
import java.math.BigDecimal;

@Service
public class EventAnalyticsService {

    private final EventAnalyticsRepository analyticsRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final TicketTypeRepository ticketTypeRepository;

    public EventAnalyticsService(
            EventAnalyticsRepository analyticsRepository,
            EventRepository eventRepository,
            UserRepository userRepository,
            TicketTypeRepository ticketTypeRepository
    ) {
        this.analyticsRepository = analyticsRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.ticketTypeRepository = ticketTypeRepository;
    }

    public EventAnalyticsResponse getEventAnalytics(String email, Long eventId) {

        User organizer = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        if (!event.getOrganizer().getId().equals(organizer.getId())) {
            throw new IllegalArgumentException("You are not the organizer of this event");
        }

        Long totalBookings = analyticsRepository.countBookingsByEvent(eventId);

        Long confirmedBookings = analyticsRepository.countBookingsByEventAndStatus(
                eventId, BookingStatus.CONFIRMED
        );

        Long cancelledBookings = analyticsRepository.countBookingsByEventAndStatus(
                eventId, BookingStatus.CANCELLED
        );

        Long pendingBookings = analyticsRepository.countBookingsByEventAndStatus(
                eventId, BookingStatus.PENDING
        );

        Long totalTicketsSold = ticketTypeRepository.findByEvent_IdOrderByIdAsc(eventId)
                .stream()
                .mapToLong(ticketType -> ticketType.getSoldCount())
                .sum();

        Long totalCheckIns = analyticsRepository.countCheckInsByEvent(eventId);

        BigDecimal totalRevenue = analyticsRepository.getRevenueByEvent(eventId);

        return new EventAnalyticsResponse(
                event.getId(),
                event.getTitle(),
                totalBookings,
                confirmedBookings,
                cancelledBookings,
                pendingBookings,
                totalTicketsSold,
                totalCheckIns,
                totalRevenue
        );
    }

    public List<DailyBookingAnalyticsResponse> getDailyBookingAnalytics(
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

    return analyticsRepository.getBookingsByEvent(eventId)
            .stream()
            .filter(booking -> booking.getStatus() == BookingStatus.CONFIRMED)
            .collect(Collectors.groupingBy(
                    booking -> booking.getCreatedAt().toLocalDate()
            ))
            .entrySet()
            .stream()
            .sorted(Map.Entry.comparingByKey())
            .map(entry -> new DailyBookingAnalyticsResponse(
                    entry.getKey(),
                    (long) entry.getValue().size(),
                    entry.getValue().stream()
                            .mapToLong(booking -> booking.getQuantity())
                            .sum()
            ))
            .toList();
}

}