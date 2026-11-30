package com.eventsphere.analytics.dto;

import java.math.BigDecimal;

public record EventAnalyticsResponse(
        Long eventId,
        String eventTitle,
        Long totalBookings,
        Long confirmedBookings,
        Long cancelledBookings,
        Long pendingBookings,
        Long totalTicketsSold,
        Long totalCheckIns,
        BigDecimal totalRevenue
) {
}