package com.eventsphere.admin.controller;

import com.eventsphere.admin.dto.PlatformAnalyticsResponse;
import com.eventsphere.admin.service.PlatformAnalyticsService;
import com.eventsphere.common.response.ApiResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/analytics")
public class PlatformAnalyticsController {

    private final PlatformAnalyticsService analyticsService;

    public PlatformAnalyticsController(
            PlatformAnalyticsService analyticsService
    ) {
        this.analyticsService = analyticsService;
    }

    @GetMapping
    public ApiResponse<PlatformAnalyticsResponse> getPlatformAnalytics() {

        PlatformAnalyticsResponse response =
                analyticsService.getPlatformAnalytics();

        return ApiResponse.success(
                "Platform analytics fetched successfully",
                response
        );
    }
}