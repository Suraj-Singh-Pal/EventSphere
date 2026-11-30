package com.eventsphere.admin.service;

import com.eventsphere.admin.dto.PlatformAnalyticsResponse;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.user.entity.UserRole;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class PlatformAnalyticsService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;
    private final DigitalTicketRepository digitalTicketRepository;

    public PlatformAnalyticsService(
            UserRepository userRepository,
            EventRepository eventRepository,
            BookingRepository bookingRepository,
            DigitalTicketRepository digitalTicketRepository
    ) {
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
        this.digitalTicketRepository = digitalTicketRepository;
    }

    public PlatformAnalyticsResponse getPlatformAnalytics() {

        Long totalUsers = userRepository.countTotalUsers();

        Long totalOrganizers =
                userRepository.countUsersByRole(UserRole.ORGANIZER);

        Long totalAttendees =
                userRepository.countUsersByRole(UserRole.ATTENDEE);

        Long totalEvents = eventRepository.countTotalEvents();

        Long publishedEvents =
                eventRepository.countEventsByStatus(EventStatus.PUBLISHED);

        Long cancelledEvents =
                eventRepository.countEventsByStatus(EventStatus.CANCELLED);

        Long totalBookings = bookingRepository.countTotalBookings();

        Long confirmedBookings =
                bookingRepository.countBookingsByStatus(BookingStatus.CONFIRMED);

        Long cancelledBookings =
                bookingRepository.countBookingsByStatus(BookingStatus.CANCELLED);

        Long totalTicketsSold =
                bookingRepository.sumTicketsByStatus(BookingStatus.CONFIRMED);

        Long totalCheckIns =
                digitalTicketRepository.countByCheckInStatus(
                        CheckInStatus.CHECKED_IN
                );

        BigDecimal totalRevenue =
                bookingRepository.sumRevenueByStatus(BookingStatus.CONFIRMED);

        return new PlatformAnalyticsResponse(
                totalUsers,
                totalOrganizers,
                totalAttendees,
                totalEvents,
                publishedEvents,
                cancelledEvents,
                totalBookings,
                confirmedBookings,
                cancelledBookings,
                totalTicketsSold,
                totalCheckIns,
                totalRevenue
        );
    }
}