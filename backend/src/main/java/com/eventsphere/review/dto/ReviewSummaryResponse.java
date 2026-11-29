package com.eventsphere.review.dto;

public record ReviewSummaryResponse(
        Long eventId,
        Double averageRating,
        Long totalReviews
) {
}