
package com.eventsphere.favorite.dto;

import java.time.LocalDateTime;

public record FavoriteResponse(
        Long id,
        Long eventId,
        String eventTitle,
        String city,
        String category,
        LocalDateTime eventStartDate,
        LocalDateTime favoritedAt
) {
}
