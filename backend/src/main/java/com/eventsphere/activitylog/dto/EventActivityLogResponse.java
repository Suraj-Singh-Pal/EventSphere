package com.eventsphere.activitylog.dto;

import java.time.LocalDateTime;

public record EventActivityLogResponse(

        Long id,
        String action,
        String description,
        Long eventId,
        String eventTitle,
        Long performedById,
        String performedByName,
        LocalDateTime createdAt

) {
}