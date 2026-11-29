
package com.eventsphere.payment.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.payment.dto.PaymentRequest;
import com.eventsphere.payment.dto.PaymentResponse;
import com.eventsphere.payment.dto.MockPaymentRequest;
import com.eventsphere.payment.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/initiate")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<PaymentResponse>> initiatePayment(
            @Valid @RequestBody PaymentRequest request,
            Authentication authentication
    ) {

        PaymentResponse response = paymentService.initiatePayment(
                request,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Payment initiated successfully",
                        response
                ));
    }

    @PatchMapping("/{paymentId}/mock-process")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<PaymentResponse>> processMockPayment(
            @PathVariable Long paymentId,
            @Valid @RequestBody MockPaymentRequest request,
            Authentication authentication
    ) {

        PaymentResponse response = paymentService.processMockPayment(
                paymentId,
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Mock payment processed successfully",
                        response
                )
        );
    }

    
@GetMapping("/my")
@PreAuthorize("hasRole('ATTENDEE')")
public ResponseEntity<ApiResponse<java.util.List<PaymentResponse>>> getMyPayments(
        Authentication authentication
) {

    java.util.List<PaymentResponse> response = paymentService.getMyPayments(
            authentication.getName()
    );

    return ResponseEntity.ok(
            ApiResponse.success(
                    "Payment history fetched successfully",
                    response
            )
    );
}


}
