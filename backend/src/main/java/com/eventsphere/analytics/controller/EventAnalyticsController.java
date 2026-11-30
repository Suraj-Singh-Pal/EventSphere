package com.eventsphere.analytics.controller;

import com.eventsphere.analytics.dto.EventAnalyticsResponse;
import com.eventsphere.analytics.service.EventAnalyticsService;
import com.eventsphere.common.response.ApiResponse;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.eventsphere.analytics.dto.TicketTypeAnalyticsResponse;
import com.eventsphere.analytics.service.TicketTypeAnalyticsService;
import java.util.List;
import com.eventsphere.analytics.dto.DailyBookingAnalyticsResponse;

@RestController
@RequestMapping("/api/v1/analytics")
public class EventAnalyticsController {

    private final EventAnalyticsService analyticsService;
    private final TicketTypeAnalyticsService ticketTypeAnalyticsService;

    public EventAnalyticsController(
        EventAnalyticsService analyticsService,
        TicketTypeAnalyticsService ticketTypeAnalyticsService
) {
    this.analyticsService = analyticsService;
    this.ticketTypeAnalyticsService = ticketTypeAnalyticsService;
}

    @GetMapping("/events/{eventId}")
    public ApiResponse<EventAnalyticsResponse> getEventAnalytics(
            @PathVariable Long eventId,
            Authentication authentication
    ) {
        EventAnalyticsResponse response = analyticsService.getEventAnalytics(
                authentication.getName(),
                eventId
        );

        return ApiResponse.success(
                "Event analytics fetched successfully",
                response
        );
    }

    @GetMapping("/events/{eventId}/ticket-types")
public ApiResponse<List<TicketTypeAnalyticsResponse>> getTicketTypeAnalytics(
        @PathVariable Long eventId,
        Authentication authentication
) {
    List<TicketTypeAnalyticsResponse> response =
            ticketTypeAnalyticsService.getTicketTypeAnalytics(
                    authentication.getName(), eventId
            );

    return ApiResponse.success(
            "Ticket type analytics fetched successfully",
            response
    );
}

@GetMapping("/events/{eventId}/daily")
public ApiResponse<List<DailyBookingAnalyticsResponse>> getDailyBookingAnalytics(
        @PathVariable Long eventId,
        Authentication authentication
) {
    List<DailyBookingAnalyticsResponse> response =
            analyticsService.getDailyBookingAnalytics(
                    authentication.getName(), eventId
            );

    return ApiResponse.success(
            "Daily booking analytics fetched successfully",
            response
    );
}

}