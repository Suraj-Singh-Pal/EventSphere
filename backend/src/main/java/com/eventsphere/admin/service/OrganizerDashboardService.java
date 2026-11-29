package com.eventsphere.admin.service;

import com.eventsphere.admin.dto.OrganizerDashboardResponse;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.payment.entity.PaymentStatus;
import com.eventsphere.payment.repository.PaymentRepository;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class OrganizerDashboardService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;
    private final DigitalTicketRepository digitalTicketRepository;
    private final PaymentRepository paymentRepository;

    public OrganizerDashboardService(
            UserRepository userRepository,
            EventRepository eventRepository,
            BookingRepository bookingRepository,
            DigitalTicketRepository digitalTicketRepository,
            PaymentRepository paymentRepository
    ) {
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
        this.digitalTicketRepository = digitalTicketRepository;
        this.paymentRepository = paymentRepository;
    }

    public OrganizerDashboardResponse getDashboard(
            String organizerEmail
    ) {

        var organizer = userRepository.findByEmail(organizerEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Organizer not found"
                ));

        Long organizerId = organizer.getId();

        long totalEvents =
                eventRepository.countByOrganizer_Id(organizerId);

        long publishedEvents =
                eventRepository.countByOrganizer_IdAndStatus(
                        organizerId,
                        EventStatus.PUBLISHED
                );

        long totalBookings =
                bookingRepository.countByEvent_Organizer_Id(organizerId);

        long confirmedBookings =
                bookingRepository.countByEvent_Organizer_IdAndStatus(
                        organizerId,
                        BookingStatus.CONFIRMED
                );

        Long ticketQuantity =
                bookingRepository.sumQuantityByOrganizerAndStatus(
                        organizerId,
                        BookingStatus.CONFIRMED
                );

        long totalTicketsSold = ticketQuantity != null
                ? ticketQuantity
                : 0L;

        long totalCheckIns =
                digitalTicketRepository
                        .countByBooking_Event_Organizer_IdAndCheckInStatus(
                                organizerId,
                                CheckInStatus.CHECKED_IN
                        );

        BigDecimal totalRevenue =
                paymentRepository.sumRevenueByOrganizerAndStatus(
                        organizerId,
                        PaymentStatus.SUCCESS
                );

        if (totalRevenue == null) {
            totalRevenue = BigDecimal.ZERO;
        }

        return new OrganizerDashboardResponse(
                totalEvents,
                publishedEvents,
                totalBookings,
                confirmedBookings,
                totalTicketsSold,
                totalCheckIns,
                totalRevenue
        );
    }
}