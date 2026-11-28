package com.eventsphere.admin.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.user.dto.UserResponse;
import com.eventsphere.user.service.UserMapper;
import com.eventsphere.user.service.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final UserMapper userMapper;

    public AdminController(
            UserService userService,
            UserMapper userMapper) {

        this.userService = userService;
        this.userMapper = userMapper;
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
}