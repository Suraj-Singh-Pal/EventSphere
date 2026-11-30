package com.eventsphere.admin.dto;

import com.eventsphere.user.entity.UserRole;
import java.time.LocalDateTime;

public record AdminUserResponse(
        Long id,
        String name,
        String email,
        UserRole role,
        Boolean enabled,
        LocalDateTime createdAt
) {}