package com.eventsphere.booking.dto;

import com.eventsphere.booking.entity.BookingStatus;
import java.time.LocalDateTime;

public record AttendeeResponse(

        Long bookingId,
        String bookingReference,
        String attendeeName,
        String attendeeEmail,
        String ticketTypeName,
        Integer quantity,
        BookingStatus bookingStatus,
        LocalDateTime bookingDate

) {
}