package com.eventsphere.waitlist.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record WaitlistRequest(

        @NotNull(message = "Ticket type ID is required")
        @Positive(message = "Ticket type ID must be positive")
        Long ticketTypeId

) {
}