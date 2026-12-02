package com.eventsphere.activitylog;

import com.eventsphere.activitylog.dto.EventActivityLogResponse;
import com.eventsphere.activitylog.service.EventActivityLogService;
import com.eventsphere.common.response.ApiResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/organizer/events")
public class EventActivityLogController {

    private final EventActivityLogService activityLogService;

    public EventActivityLogController(
            EventActivityLogService activityLogService
    ) {
        this.activityLogService = activityLogService;
    }

    @GetMapping("/{eventId}/activity-logs")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<List<EventActivityLogResponse>> getEventActivities(
            @PathVariable Long eventId,
            Authentication authentication
    ) {

        List<EventActivityLogResponse> activities =
                activityLogService.getEventActivities(
                        eventId,
                        authentication.getName()
                );

        return ApiResponse.success(
                "Event activity logs fetched successfully",
                activities
        );
    }
}