package com.eventsphere.refund.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RefundRequest(

        @NotBlank(message = "Refund reason cannot be empty")
        @Size(max = 500, message = "Refund reason cannot exceed 500 characters")
        String reason

) {
}