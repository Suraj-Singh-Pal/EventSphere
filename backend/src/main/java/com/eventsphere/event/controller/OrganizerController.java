package com.eventsphere.event.controller;

import com.eventsphere.common.response.ApiResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/organizer")
@PreAuthorize("hasRole('ORGANIZER')")
public class OrganizerController {

    @GetMapping("/test")
    public ApiResponse<String> testOrganizerAccess() {

        return ApiResponse.success(
                "Organizer access granted successfully",
                "Access granted"
        );
    }
}