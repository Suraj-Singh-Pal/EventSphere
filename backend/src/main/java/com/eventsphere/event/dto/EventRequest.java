package com.eventsphere.event.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Positive;
import java.time.LocalDateTime;

public record EventRequest(

        @NotBlank(message = "Event title is required")
        @Size(max = 200, message = "Title cannot exceed 200 characters")
        String title,

        @NotBlank(message = "Event description is required")
        String description,

        @NotBlank(message = "Event category is required")
        @Size(max = 100, message = "Category cannot exceed 100 characters")
        String category,

        @NotBlank(message = "Venue is required")
        @Size(max = 200, message = "Venue cannot exceed 200 characters")
        String venue,

        @NotBlank(message = "City is required")
        @Size(max = 100, message = "City cannot exceed 100 characters")
        String city,

        @NotNull(message = "Event start date and time are required")
        LocalDateTime startDateTime,

        @NotNull(message = "Event end date and time are required")
        LocalDateTime endDateTime,

        @NotNull(message = "Total capacity is required")
        @Positive(message = "Capacity must be greater than zero")
        Integer totalCapacity

) {
}