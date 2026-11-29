
package com.eventsphere.checkin.dto;

import com.eventsphere.checkin.entity.CheckInStatus;
import java.time.LocalDateTime;

public record DigitalTicketResponse(
        Long id,
        String ticketCode,
        String eventTitle,
        String eventVenue,
        String eventCity,
        LocalDateTime eventStartDateTime,
        String ticketTypeName,
        Integer quantity,
        CheckInStatus checkInStatus,
        LocalDateTime checkedInAt,
        Long bookingId,
        String bookingReference,
        LocalDateTime createdAt
) {
}
