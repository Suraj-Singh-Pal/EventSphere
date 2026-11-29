package com.eventsphere.checkin.controller;

import com.eventsphere.checkin.dto.CheckInRequest;
import com.eventsphere.checkin.dto.CheckInResponse;
import com.eventsphere.checkin.service.CheckInService;
import com.eventsphere.common.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/check-in")
public class CheckInController {

    private final CheckInService checkInService;

    public CheckInController(CheckInService checkInService) {
        this.checkInService = checkInService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<CheckInResponse> checkIn(
            @Valid @RequestBody CheckInRequest request,
            Authentication authentication
    ) {
        CheckInResponse response = checkInService.checkIn(
                request.ticketCode(),
                authentication.getName()
        );

        return ApiResponse.success(
                "Attendee checked in successfully",
                response
        );
    }
}