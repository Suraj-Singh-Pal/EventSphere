package com.eventsphere.analytics.dto;

import java.time.LocalDate;

public record DailyBookingAnalyticsResponse(
        LocalDate bookingDate,
        Long totalBookings,
        Long totalTicketsSold
) {
}