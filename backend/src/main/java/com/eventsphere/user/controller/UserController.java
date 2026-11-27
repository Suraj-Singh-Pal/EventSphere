package com.eventsphere.user.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.user.dto.RegisterRequest;
import com.eventsphere.user.dto.UserResponse;
import com.eventsphere.user.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponse>> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        UserResponse userResponse = userService.registerUser(request);

        ApiResponse<UserResponse> response =
                ApiResponse.success(
                        "User registered successfully",
                        userResponse
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}