package com.eventsphere.analytics.dto;

import java.math.BigDecimal;

public record TicketTypeAnalyticsResponse(
        Long ticketTypeId,
        String ticketTypeName,
        BigDecimal ticketPrice,
        Long totalQuantity,
        Long soldCount,
        Long remainingTickets,
        BigDecimal totalRevenue
) {
}