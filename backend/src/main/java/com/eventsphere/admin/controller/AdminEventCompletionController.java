package com.eventsphere.admin.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.event.service.EventCompletionService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/events")
@PreAuthorize("hasRole('ADMIN')")
public class AdminEventCompletionController {

    private final EventCompletionService eventCompletionService;

    public AdminEventCompletionController(
            EventCompletionService eventCompletionService) {
        this.eventCompletionService = eventCompletionService;
    }

    @PostMapping("/complete-expired")
    public ResponseEntity<ApiResponse<Integer>> completeExpiredEvents() {

        int completedCount =
                eventCompletionService.completeExpiredEvents();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Expired events completed successfully",
                        completedCount
                )
        );
    }
}