package com.eventsphere.analytics.repository;

import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;

@Repository
public class EventAnalyticsRepository {

    private final BookingRepository bookingRepository;
    private final DigitalTicketRepository digitalTicketRepository;

    public EventAnalyticsRepository(
            BookingRepository bookingRepository,
            DigitalTicketRepository digitalTicketRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.digitalTicketRepository = digitalTicketRepository;
    }

    public Long countBookingsByEventAndStatus(Long eventId, BookingStatus status) {
        return bookingRepository.findByEvent_Id(eventId)
                .stream()
                .filter(booking -> booking.getStatus() == status)
                .count();
    }

    public Long countBookingsByEvent(Long eventId) {
        return (long) bookingRepository.findByEvent_Id(eventId).size();
    }

    public Long countCheckInsByEvent(Long eventId) {
        return digitalTicketRepository.countByBooking_Event_IdAndCheckInStatus(
                eventId,
                CheckInStatus.CHECKED_IN
        );
    }

    public BigDecimal getRevenueByEvent(Long eventId) {
        return bookingRepository.sumRevenueByEventAndStatus(
                eventId,
                BookingStatus.CONFIRMED
        );
    }

    public BigDecimal getRevenueByTicketType(Long ticketTypeId) {
    return bookingRepository.sumRevenueByTicketTypeAndStatus(
            ticketTypeId, BookingStatus.CONFIRMED
    );
}

public java.util.List<com.eventsphere.booking.entity.Booking> getBookingsByEvent(
        Long eventId
) {
    return bookingRepository.findByEvent_Id(eventId);
}

}