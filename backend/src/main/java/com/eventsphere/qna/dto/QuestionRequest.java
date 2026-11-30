package com.eventsphere.qna.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record QuestionRequest(

        @NotBlank(message = "Question cannot be empty")
        @Size(max = 1000, message = "Question cannot exceed 1000 characters")
        String question

) {
}