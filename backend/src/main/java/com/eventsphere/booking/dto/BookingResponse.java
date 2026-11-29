package com.eventsphere.booking.dto;

import com.eventsphere.booking.entity.BookingStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record BookingResponse(

        Long id,
        String bookingReference,
        Integer quantity,
        BigDecimal totalAmount,
        BookingStatus status,
        Long eventId,
        String eventTitle,
        Long ticketTypeId,
        String ticketTypeName,
        LocalDateTime createdAt

) {
}