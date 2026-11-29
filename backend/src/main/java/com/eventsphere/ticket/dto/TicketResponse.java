package com.eventsphere.ticket.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TicketResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        Integer quantity,
        Integer soldCount,
        Integer availableQuantity,
        Boolean active,
        Long eventId,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}