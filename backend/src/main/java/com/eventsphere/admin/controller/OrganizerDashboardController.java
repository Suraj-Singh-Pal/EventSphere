package com.eventsphere.admin.controller;

import com.eventsphere.admin.dto.OrganizerDashboardResponse;
import com.eventsphere.admin.service.OrganizerDashboardService;
import com.eventsphere.common.response.ApiResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/organizer/dashboard")
public class OrganizerDashboardController {

    private final OrganizerDashboardService organizerDashboardService;

    public OrganizerDashboardController(
            OrganizerDashboardService organizerDashboardService
    ) {
        this.organizerDashboardService = organizerDashboardService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<OrganizerDashboardResponse> getDashboard(
            Authentication authentication
    ) {

        OrganizerDashboardResponse response =
                organizerDashboardService.getDashboard(
                        authentication.getName()
                );

        return ApiResponse.success(
                "Organizer dashboard fetched successfully",
                response
        );
    }
}