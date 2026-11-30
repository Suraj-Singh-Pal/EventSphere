package com.eventsphere.qna.dto;

import java.time.LocalDateTime;

public record EventQuestionResponse(

        Long id,
        Long eventId,
        String eventTitle,
        Long userId,
        String attendeeName,
        String question,
        String answer,
        LocalDateTime answeredAt,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {
}