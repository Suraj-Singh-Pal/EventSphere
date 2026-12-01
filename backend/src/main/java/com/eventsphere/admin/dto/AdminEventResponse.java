package com.eventsphere.admin.dto;

import com.eventsphere.event.entity.EventStatus;
import java.time.LocalDateTime;

public record AdminEventResponse(
        Long id,
        String title,
        String category,
        String venue,
        String city,
        LocalDateTime startDateTime,
        LocalDateTime endDateTime,
        Integer totalCapacity,
        EventStatus status,
        Long organizerId,
        String organizerName,
        String organizerEmail,
        LocalDateTime createdAt
) {}