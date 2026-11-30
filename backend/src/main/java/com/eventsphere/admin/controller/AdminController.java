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

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final UserMapper userMapper;
    private final AdminUserService adminUserService;

    public AdminController(
        UserService userService,
        UserMapper userMapper,
        AdminUserService adminUserService) {

    this.userService = userService;
    this.userMapper = userMapper;
    this.adminUserService = adminUserService;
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

}