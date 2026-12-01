package com.eventsphere.waitlist.dto;

import com.eventsphere.waitlist.entity.WaitlistStatus;
import java.time.LocalDateTime;

public record WaitlistResponse(

        Long id,
        Long ticketTypeId,
        String ticketTypeName,
        Long eventId,
        String eventTitle,
        WaitlistStatus status,
        LocalDateTime joinedAt

) {
}