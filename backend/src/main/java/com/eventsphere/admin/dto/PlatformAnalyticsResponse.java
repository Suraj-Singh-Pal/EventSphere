package com.eventsphere.admin.dto;

import java.math.BigDecimal;

public record PlatformAnalyticsResponse(
        Long totalUsers,
        Long totalOrganizers,
        Long totalAttendees,
        Long totalEvents,
        Long publishedEvents,
        Long cancelledEvents,
        Long totalBookings,
        Long confirmedBookings,
        Long cancelledBookings,
        Long totalTicketsSold,
        Long totalCheckIns,
        BigDecimal totalRevenue
) {}