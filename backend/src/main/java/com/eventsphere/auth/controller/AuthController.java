package com.eventsphere.auth.controller;

import com.eventsphere.auth.dto.LoginRequest;
import com.eventsphere.auth.dto.LoginResponse;
import com.eventsphere.auth.service.AuthService;
import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.user.dto.UserResponse;
import com.eventsphere.user.repository.UserRepository;
import com.eventsphere.user.service.UserMapper;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public AuthController(
            AuthService authService,
            UserRepository userRepository,
            UserMapper userMapper) {

        this.authService = authService;
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse loginResponse = authService.login(request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Login successful",
                        loginResponse
                )
        );
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> getCurrentUser(
            Authentication authentication) {

        String email = authentication.getName();

        UserResponse userResponse = userRepository.findByEmail(email)
                .map(userMapper::toResponse)
                .orElseThrow();

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Current user retrieved successfully",
                        userResponse
                )
        );
    }
}