package com.eventsphere.auth.dto;

import com.eventsphere.user.dto.UserResponse;

public record LoginResponse(
        String accessToken,
        String tokenType,
        UserResponse user
) {
}