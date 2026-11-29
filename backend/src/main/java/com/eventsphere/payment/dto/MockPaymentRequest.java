
package com.eventsphere.payment.dto;

import jakarta.validation.constraints.NotNull;

public record MockPaymentRequest(

        @NotNull(message = "Payment success result is required")
        Boolean success

) {
}
