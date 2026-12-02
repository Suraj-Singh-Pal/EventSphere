package com.eventsphere.booking.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record BookingRequest(

        @NotNull(message = "Ticket type ID is required")
        Long ticketTypeId,

        @NotNull(message = "Booking quantity is required")
        @Positive(message = "Booking quantity must be greater than zero")
        Integer quantity,

        String couponCode

) {
}