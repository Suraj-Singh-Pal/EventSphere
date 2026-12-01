package com.eventsphere.admin.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.user.dto.UserResponse;
import com.eventsphere.user.service.UserMapper;
import com.eventsphere.user.service.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.eventsphere.admin.dto.AdminUserResponse;
import com.eventsphere.admin.service.AdminUserService;
import java.util.List;
import com.eventsphere.admin.dto.AdminEventResponse;
import com.eventsphere.admin.service.AdminEventService;


@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final UserMapper userMapper;
    private final AdminUserService adminUserService;
    private final AdminEventService adminEventService;

    public AdminController(
        UserService userService,
        UserMapper userMapper,
        AdminUserService adminUserService,
        AdminEventService adminEventService) {

    this.userService = userService;
    this.userMapper = userMapper;
    this.adminUserService = adminUserService;
    this.adminEventService = adminEventService;
}

    @GetMapping("/test")
    public ApiResponse<String> testAdminAccess() {

        return ApiResponse.success(
                "Admin access granted successfully",
                "Access granted"
        );
    }

    @GetMapping("/users")
    public ApiResponse<List<UserResponse>> getAllUsers() {

        List<UserResponse> users = userService.getAllUsers()
                .stream()
                .map(userMapper::toResponse)
                .toList();

        return ApiResponse.success(
                "Users retrieved successfully",
                users
        );
    }

    @PatchMapping("/users/{userId}/status")
public ApiResponse<AdminUserResponse> updateUserStatus(
        @PathVariable Long userId,
        @RequestParam boolean enabled) {

    AdminUserResponse user = adminUserService.updateUserStatus(userId, enabled);

    return ApiResponse.success(
            enabled ? "User enabled successfully" : "User disabled successfully",
            user
    );
}

@GetMapping("/events")
public ApiResponse<List<AdminEventResponse>> getAllEvents() {

    List<AdminEventResponse> events = adminEventService.getAllEvents();

    return ApiResponse.success(
            "All events retrieved successfully",
            events
    );
}

    @GetMapping("/events/{eventId}")
public ApiResponse<AdminEventResponse> getEventById(
        @PathVariable Long eventId) {

    AdminEventResponse event = adminEventService.getEventById(eventId);

    return ApiResponse.success(
            "Event details retrieved successfully",
            event
    );
}

    @PatchMapping("/events/{eventId}/cancel")
public ApiResponse<AdminEventResponse> cancelEvent(
        @PathVariable Long eventId) {

    AdminEventResponse event = adminEventService.cancelEvent(eventId);

    return ApiResponse.success(
            "Event cancelled successfully by admin",
            event
    );
}

}