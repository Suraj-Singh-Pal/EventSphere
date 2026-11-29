
package com.eventsphere.payment.dto;

import jakarta.validation.constraints.NotNull;

public record PaymentRequest(

        @NotNull(message = "Booking ID is required")
        Long bookingId

) {
}
