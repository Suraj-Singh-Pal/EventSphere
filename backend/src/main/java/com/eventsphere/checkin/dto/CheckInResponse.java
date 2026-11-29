package com.eventsphere.checkin.dto;

import java.time.LocalDateTime;

public record CheckInResponse(
        Long id,
        String ticketCode,
        String eventTitle,
        String attendeeName,
        String attendeeEmail,
        String ticketTypeName,
        Integer quantity,
        String checkInStatus,
        LocalDateTime checkedInAt,
        Long bookingId
) {
}