package com.eventsphere.event.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.event.dto.EventRequest;
import com.eventsphere.event.dto.EventResponse;
import com.eventsphere.event.service.EventService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<EventResponse> createEvent(
            @Valid @RequestBody EventRequest request,
            Authentication authentication) {

        EventResponse response = eventService.createEvent(
                request,
                authentication.getName()
        );

        return ApiResponse.success(
                "Event created successfully",
                response
        );
    }

    @GetMapping
    public ApiResponse<List<EventResponse>> getPublishedEvents() {

        List<EventResponse> events =
                eventService.getPublishedEvents();

        return ApiResponse.success(
                "Published events retrieved successfully",
                events
        );
    }

    @GetMapping("/{id}")
    public ApiResponse<EventResponse> getPublishedEventById(
            @PathVariable Long id) {

        EventResponse event =
                eventService.getPublishedEventById(id);

        return ApiResponse.success(
                "Published event retrieved successfully",
                event
        );
    }

    @GetMapping("/organizer/my-events")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<List<EventResponse>> getMyEvents(
            Authentication authentication) {

        List<EventResponse> events =
                eventService.getMyEvents(authentication.getName());

        return ApiResponse.success(
                "Your events retrieved successfully",
                events
        );
    }

    @PatchMapping("/{id}/publish")
@PreAuthorize("hasRole('ORGANIZER')")
public ApiResponse<EventResponse> publishEvent(
        @PathVariable Long id,
        Authentication authentication) {

    EventResponse event = eventService.publishEvent(
            id,
            authentication.getName()
    );

    return ApiResponse.success("Event published successfully", event);
}

    @PutMapping("/{id}")
@PreAuthorize("hasRole('ORGANIZER')")
public ApiResponse<EventResponse> updateEvent(
        @PathVariable Long id,
        @Valid @RequestBody EventRequest request,
        Authentication authentication) {

    EventResponse updatedEvent = eventService.updateEvent(
            id,
            request,
            authentication.getName()
    );

    return ApiResponse.success(
            "Event updated successfully",
            updatedEvent
    );
}

    @PatchMapping("/{id}/cancel")
@PreAuthorize("hasRole('ORGANIZER')")
public ApiResponse<EventResponse> cancelEvent(
        @PathVariable Long id,
        Authentication authentication) {

    EventResponse cancelledEvent = eventService.cancelEvent(
            id,
            authentication.getName()
    );

    return ApiResponse.success(
            "Event cancelled successfully",
            cancelledEvent
    );
}

}