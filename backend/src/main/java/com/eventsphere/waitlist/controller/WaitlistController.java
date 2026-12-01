package com.eventsphere.waitlist.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.waitlist.dto.WaitlistRequest;
import com.eventsphere.waitlist.dto.WaitlistResponse;
import com.eventsphere.waitlist.service.WaitlistService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/waitlist")
@PreAuthorize("hasRole('ATTENDEE')")
public class WaitlistController {

    private final WaitlistService waitlistService;

    public WaitlistController(WaitlistService waitlistService) {
        this.waitlistService = waitlistService;
    }

    @PostMapping("/join")
    public ResponseEntity<ApiResponse<WaitlistResponse>> joinWaitlist(
            @Valid @RequestBody WaitlistRequest request,
            Principal principal
    ) {

        WaitlistResponse response = waitlistService.joinWaitlist(
                request,
                principal.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Waitlist joined successfully",
                        response
                )
        );
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<WaitlistResponse>>> getMyWaitlist(
            Principal principal
    ) {

        List<WaitlistResponse> response =
                waitlistService.getMyWaitlist(principal.getName());

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Waitlist retrieved successfully",
                        response
                )
        );
    }

    @DeleteMapping("/{waitlistId}")
    public ResponseEntity<ApiResponse<Void>> leaveWaitlist(
            @PathVariable Long waitlistId,
            Principal principal
    ) {

        waitlistService.leaveWaitlist(
                waitlistId,
                principal.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Waitlist entry cancelled successfully",
                        null
                )
        );
    }
}