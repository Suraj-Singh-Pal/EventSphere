
package com.eventsphere.notification.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.notification.dto.NotificationResponse;
import com.eventsphere.notification.service.NotificationService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService
    ) {
        this.notificationService = notificationService;
    }

    @GetMapping("/my")
    public ApiResponse<List<NotificationResponse>> getMyNotifications(
            Authentication authentication
    ) {
        List<NotificationResponse> response =
                notificationService.getMyNotifications(
                        authentication.getName());

        return ApiResponse.success(
                "Notifications fetched successfully", response);
    }

    @GetMapping("/unread-count")
    public ApiResponse<Long> getUnreadCount(
            Authentication authentication
    ) {
        long count = notificationService.getUnreadCount(
                authentication.getName());

        return ApiResponse.success(
                "Unread notification count fetched successfully",
                count);
    }

    @PatchMapping("/{notificationId}/read")
    public ApiResponse<NotificationResponse> markAsRead(
            @PathVariable Long notificationId,
            Authentication authentication
    ) {
        NotificationResponse response =
                notificationService.markAsRead(
                        authentication.getName(), notificationId);

        return ApiResponse.success(
                "Notification marked as read successfully",
                response);
    }

    @PatchMapping("/read-all")
    public ApiResponse<Void> markAllAsRead(
            Authentication authentication
    ) {
        notificationService.markAllAsRead(
                authentication.getName());

        return ApiResponse.success(
                "All notifications marked as read successfully",
                null);
    }
}
