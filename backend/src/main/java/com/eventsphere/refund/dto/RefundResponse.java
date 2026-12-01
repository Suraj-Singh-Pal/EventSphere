package com.eventsphere.refund.dto;

import com.eventsphere.refund.entity.RefundStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record RefundResponse(
        Long id,
        Long bookingId,
        String bookingReference,
        Long paymentId,
        String paymentReference,
        Long userId,
        String userName,
        String userEmail,
        BigDecimal refundAmount,
        String reason,
        RefundStatus status,
        LocalDateTime createdAt,
        LocalDateTime processedAt
) {
}