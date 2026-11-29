
package com.eventsphere.payment.dto;

import com.eventsphere.payment.entity.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(

        Long id,
        String paymentReference,
        BigDecimal amount,
        PaymentStatus status,
        String paymentMethod,
        Long bookingId,
        String bookingReference,
        LocalDateTime createdAt

) {
}
