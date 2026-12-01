package com.eventsphere.refund;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.refund.dto.RefundResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/refunds")
@PreAuthorize("hasRole('ADMIN')")
public class AdminRefundController {

    private final RefundService refundService;

    public AdminRefundController(RefundService refundService) {
        this.refundService = refundService;
    }

    @GetMapping
    public ApiResponse<List<RefundResponse>> getAllRefunds() {
        return ApiResponse.success(
                "All refund requests fetched successfully",
                refundService.getAllRefunds()
        );
    }

    @PatchMapping("/{refundId}/approve")
    public ApiResponse<RefundResponse> approveRefund(
            @PathVariable Long refundId
    ) {
        return ApiResponse.success(
                "Refund approved successfully",
                refundService.approveRefund(refundId)
        );
    }

    @PatchMapping("/{refundId}/reject")
    public ApiResponse<RefundResponse> rejectRefund(
            @PathVariable Long refundId
    ) {
        return ApiResponse.success(
                "Refund rejected successfully",
                refundService.rejectRefund(refundId)
        );
    }

    @PatchMapping("/{refundId}/complete")
    public ApiResponse<RefundResponse> completeRefund(
            @PathVariable Long refundId
    ) {
        return ApiResponse.success(
                "Mock refund completed successfully",
                refundService.completeRefund(refundId)
        );
    }
}