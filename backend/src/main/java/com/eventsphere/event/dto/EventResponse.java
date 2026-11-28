package com.eventsphere.event.dto;

import com.eventsphere.event.entity.EventStatus;
import java.time.LocalDateTime;

public record EventResponse(
        Long id,
        String title,
        String description,
        String category,
        String venue,
        String city,
        LocalDateTime startDateTime,
        LocalDateTime endDateTime,
        Integer totalCapacity,
        EventStatus status,
        Long organizerId,
        String organizerName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}