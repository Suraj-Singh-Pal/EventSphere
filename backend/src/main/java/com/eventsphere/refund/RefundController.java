package com.eventsphere.refund;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.refund.dto.RefundRequest;
import com.eventsphere.refund.dto.RefundResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/refunds")
public class RefundController {

    private final RefundService refundService;

    public RefundController(RefundService refundService) {
        this.refundService = refundService;
    }

    @PostMapping("/bookings/{bookingId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RefundResponse> requestRefund(
            @PathVariable Long bookingId,
            @Valid @RequestBody RefundRequest request
    ) {
        return ApiResponse.success(
                "Refund request submitted successfully",
                refundService.requestRefund(bookingId, request, getCurrentUserEmail())
        );
    }

    @GetMapping("/my")
    public ApiResponse<List<RefundResponse>> getMyRefunds() {
        return ApiResponse.success(
                "My refund requests fetched successfully",
                refundService.getMyRefunds(getCurrentUserEmail())
        );
    }

    private String getCurrentUserEmail() {
        return org.springframework.security.core.context.SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();
    }
}