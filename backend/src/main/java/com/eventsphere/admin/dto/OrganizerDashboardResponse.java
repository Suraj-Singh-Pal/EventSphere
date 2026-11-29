package com.eventsphere.admin.dto;

import java.math.BigDecimal;

public record OrganizerDashboardResponse(
        Long totalEvents,
        Long publishedEvents,
        Long totalBookings,
        Long confirmedBookings,
        Long totalTicketsSold,
        Long totalCheckIns,
        BigDecimal totalRevenue
) {
}