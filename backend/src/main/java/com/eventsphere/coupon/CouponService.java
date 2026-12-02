package com.eventsphere.coupon;

import com.eventsphere.coupon.dto.CouponRequest;
import com.eventsphere.coupon.dto.CouponResponse;
import com.eventsphere.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.coupon.dto.CouponValidationRequest;
import com.eventsphere.coupon.dto.CouponValidationResponse;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CouponService {

    private final CouponRepository couponRepository;

    public CouponService(CouponRepository couponRepository) {
        this.couponRepository = couponRepository;
    }

    @Transactional
    public CouponResponse createCoupon(CouponRequest request) {

        String code = request.getCode().trim().toUpperCase();

        if (couponRepository.existsByCodeIgnoreCase(code)) {
            throw new IllegalStateException("Coupon code already exists");
        }

        validateRequest(request);

        Coupon coupon = new Coupon();
        coupon.setCode(code);
        coupon.setDescription(request.getDescription().trim());
        coupon.setDiscountType(request.getDiscountType());
        coupon.setDiscountValue(request.getDiscountValue());
        coupon.setMinimumBookingAmount(request.getMinimumBookingAmount());
        coupon.setMaximumDiscountAmount(request.getMaximumDiscountAmount());
        coupon.setUsageLimit(request.getUsageLimit());
        coupon.setStartDateTime(request.getStartDateTime());
        coupon.setEndDateTime(request.getEndDateTime());
        coupon.setStatus(CouponStatus.ACTIVE);

        Coupon savedCoupon = couponRepository.save(coupon);

        return mapToResponse(savedCoupon);
    }

    @Transactional(readOnly = true)
    public List<CouponResponse> getAllCoupons() {
        return couponRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public CouponResponse getCouponById(Long id) {
        Coupon coupon = findCouponById(id);
        return mapToResponse(coupon);
    }

    @Transactional
    public CouponResponse updateCoupon(Long id, CouponRequest request) {

        Coupon coupon = findCouponById(id);

        String code = request.getCode().trim().toUpperCase();

        couponRepository.findByCodeIgnoreCase(code)
                .ifPresent(existing -> {
                    if (!existing.getId().equals(id)) {
                        throw new IllegalStateException("Coupon code already exists");
                    }
                });

        validateRequest(request);

        coupon.setCode(code);
        coupon.setDescription(request.getDescription().trim());
        coupon.setDiscountType(request.getDiscountType());
        coupon.setDiscountValue(request.getDiscountValue());
        coupon.setMinimumBookingAmount(request.getMinimumBookingAmount());
        coupon.setMaximumDiscountAmount(request.getMaximumDiscountAmount());
        coupon.setUsageLimit(request.getUsageLimit());
        coupon.setStartDateTime(request.getStartDateTime());
        coupon.setEndDateTime(request.getEndDateTime());

        return mapToResponse(couponRepository.save(coupon));
    }

    @Transactional
    public void deleteCoupon(Long id) {
        Coupon coupon = findCouponById(id);
        couponRepository.delete(coupon);
    }

    private Coupon findCouponById(Long id) {
        return couponRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Coupon not found with id: " + id));
    }

    private void validateRequest(CouponRequest request) {

        if (request.getStartDateTime().isAfter(request.getEndDateTime())) {
            throw new IllegalArgumentException("Start date must be before end date");
        }

        if (request.getDiscountType() == DiscountType.PERCENTAGE) {
            if (request.getDiscountValue().compareTo(BigDecimal.valueOf(100)) > 0) {
                throw new IllegalArgumentException(
                        "Percentage discount cannot exceed 100");
            }
        }

        if (request.getDiscountType() == DiscountType.FIXED) {
            if (request.getMaximumDiscountAmount() != null) {
                throw new IllegalArgumentException(
                        "Maximum discount amount is only applicable for percentage coupons");
            }
        }

        if (request.getUsageLimit() < 1) {
            throw new IllegalArgumentException("Usage limit must be at least 1");
        }
    }

    @Transactional
public CouponValidationResponse validateCoupon(
        CouponValidationRequest request) {

    String code = request.getCode().trim().toUpperCase();

    Coupon coupon = couponRepository.findByCodeWithLock(code)
        .orElseThrow(() ->
                new IllegalArgumentException("Invalid coupon code"));

    LocalDateTime now = LocalDateTime.now();

    if (coupon.getStatus() != CouponStatus.ACTIVE) {
        throw new IllegalStateException("Coupon is inactive");
    }

    if (now.isBefore(coupon.getStartDateTime())) {
        throw new IllegalStateException("Coupon is not yet valid");
    }

    if (now.isAfter(coupon.getEndDateTime())) {
        throw new IllegalStateException("Coupon has expired");
    }

    if (coupon.getUsedCount() >= coupon.getUsageLimit()) {
        throw new IllegalStateException("Coupon usage limit reached");
    }

    BigDecimal bookingAmount = request.getBookingAmount();

    if (bookingAmount.compareTo(coupon.getMinimumBookingAmount()) < 0) {
        throw new IllegalArgumentException(
                "Minimum booking amount required is "
                        + coupon.getMinimumBookingAmount());
    }

    BigDecimal discountAmount = calculateDiscount(coupon, bookingAmount);

    BigDecimal finalAmount = bookingAmount.subtract(discountAmount);

    return new CouponValidationResponse(
            coupon.getCode(),
            bookingAmount,
            discountAmount,
            finalAmount,
            "Coupon applied successfully"
    );
}

@Transactional
public CouponApplicationResult applyCoupon(
        String code,
        BigDecimal bookingAmount) {

    CouponValidationRequest request =
            new CouponValidationRequest();

    request.setCode(code);
    request.setBookingAmount(bookingAmount);

    CouponValidationResponse validation =
            validateCoupon(request);

    Coupon coupon = couponRepository.findByCodeWithLock(
            code.trim().toUpperCase()
    ).orElseThrow(() ->
            new IllegalArgumentException("Invalid coupon code"));

    coupon.setUsedCount(coupon.getUsedCount() + 1);

    couponRepository.save(coupon);

    return new CouponApplicationResult(
            coupon,
            validation.getOriginalAmount(),
            validation.getDiscountAmount(),
            validation.getFinalAmount()
    );
}

@Transactional
public void releaseCouponUsage(Coupon appliedCoupon) {

    if (appliedCoupon == null) {
        return;
    }

    Coupon coupon = couponRepository.findByCodeWithLock(
            appliedCoupon.getCode()
    ).orElseThrow(() ->
            new IllegalArgumentException("Coupon not found")
    );

    if (coupon.getUsedCount() > 0) {
        coupon.setUsedCount(coupon.getUsedCount() - 1);
        couponRepository.save(coupon);
    }
}

private BigDecimal calculateDiscount(
        Coupon coupon,
        BigDecimal bookingAmount) {

    BigDecimal discountAmount;

    if (coupon.getDiscountType() == DiscountType.PERCENTAGE) {

        discountAmount = bookingAmount
                .multiply(coupon.getDiscountValue())
                .divide(BigDecimal.valueOf(100), 2,
                        java.math.RoundingMode.HALF_UP);

        if (coupon.getMaximumDiscountAmount() != null
                && discountAmount.compareTo(
                        coupon.getMaximumDiscountAmount()) > 0) {

            discountAmount = coupon.getMaximumDiscountAmount();
        }

    } else {
        discountAmount = coupon.getDiscountValue();

        if (discountAmount.compareTo(bookingAmount) > 0) {
            discountAmount = bookingAmount;
        }
    }

    return discountAmount.setScale(2, java.math.RoundingMode.HALF_UP);
}

    private CouponResponse mapToResponse(Coupon coupon) {
        return new CouponResponse(
                coupon.getId(),
                coupon.getCode(),
                coupon.getDescription(),
                coupon.getDiscountType(),
                coupon.getDiscountValue(),
                coupon.getMinimumBookingAmount(),
                coupon.getMaximumDiscountAmount(),
                coupon.getUsageLimit(),
                coupon.getUsedCount(),
                coupon.getStartDateTime(),
                coupon.getEndDateTime(),
                coupon.getStatus(),
                coupon.getCreatedAt(),
                coupon.getUpdatedAt()
        );
    }
}