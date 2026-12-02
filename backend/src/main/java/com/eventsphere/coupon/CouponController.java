package com.eventsphere.coupon;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.coupon.dto.CouponRequest;
import com.eventsphere.coupon.dto.CouponResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.eventsphere.coupon.dto.CouponValidationRequest;
import com.eventsphere.coupon.dto.CouponValidationResponse;
import java.util.List;

@RestController
@RequestMapping("/api/v1/coupons")
public class CouponController {

    private final CouponService couponService;

    public CouponController(CouponService couponService) {
        this.couponService = couponService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CouponResponse> createCoupon(
            @Valid @RequestBody CouponRequest request) {

        CouponResponse response = couponService.createCoupon(request);

        return ApiResponse.success("Coupon created successfully", response);
    }

    @GetMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ApiResponse<List<CouponResponse>> getAllCoupons() {

        return ApiResponse.success(
                "Coupons retrieved successfully",
                couponService.getAllCoupons()
        );
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ApiResponse<CouponResponse> getCouponById(@PathVariable Long id) {

        return ApiResponse.success(
                "Coupon retrieved successfully",
                couponService.getCouponById(id)
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ApiResponse<CouponResponse> updateCoupon(
            @PathVariable Long id,
            @Valid @RequestBody CouponRequest request) {

        return ApiResponse.success(
                "Coupon updated successfully",
                couponService.updateCoupon(id, request)
        );
    }

    @PostMapping("/validate")
@PreAuthorize("hasRole('ATTENDEE')")
public ApiResponse<CouponValidationResponse> validateCoupon(
        @Valid @RequestBody CouponValidationRequest request) {

    return ApiResponse.success(
            "Coupon validated successfully",
            couponService.validateCoupon(request)
    );
}

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ApiResponse<Void> deleteCoupon(@PathVariable Long id) {

        couponService.deleteCoupon(id);

        return ApiResponse.success("Coupon deleted successfully", null);
    }
}