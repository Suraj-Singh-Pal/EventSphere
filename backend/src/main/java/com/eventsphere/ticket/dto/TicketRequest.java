package com.eventsphere.ticket.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record TicketRequest(

        @NotBlank(message = "Ticket name is required")
        @Size(max = 100, message = "Ticket name must not exceed 100 characters")
        String name,

        @Size(max = 500, message = "Description must not exceed 500 characters")
        String description,

        @NotNull(message = "Ticket price is required")
        @DecimalMin(value = "0.00", message = "Ticket price cannot be negative")
        BigDecimal price,

        @NotNull(message = "Ticket quantity is required")
        @Positive(message = "Ticket quantity must be greater than zero")
        Integer quantity

) {
}