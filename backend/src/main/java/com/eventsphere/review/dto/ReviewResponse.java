package com.eventsphere.review.dto;

import java.time.LocalDateTime;

public record ReviewResponse(
        Long id,
        Long eventId,
        String eventTitle,
        Long userId,
        String attendeeName,
        Integer rating,
        String comment,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}