package com.eventsphere.coupon;

import java.math.BigDecimal;

public record CouponApplicationResult(
        Coupon coupon,
        BigDecimal originalAmount,
        BigDecimal discountAmount,
        BigDecimal finalAmount
) {
}