package com.eventsphere.event.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.booking.dto.AttendeeResponse;
import com.eventsphere.event.service.EventService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/v1/organizer/events")
public class OrganizerAttendeeController {

    private final EventService eventService;

    public OrganizerAttendeeController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping("/{eventId}/attendees")
@PreAuthorize("hasRole('ORGANIZER')")
public ApiResponse<List<AttendeeResponse>> getEventAttendees(
        @PathVariable Long eventId,
        Authentication authentication
) {

    String organizerEmail = authentication.getName();

    List<AttendeeResponse> attendees =
            eventService.getEventAttendees(
                    eventId,
                    organizerEmail
            );

    return ApiResponse.success(
            "Event attendees fetched successfully",
            attendees
    );
}

@GetMapping("/{eventId}/attendees/export")
@PreAuthorize("hasRole('ORGANIZER')")
public ResponseEntity<byte[]> exportEventAttendees(
        @PathVariable Long eventId,
        Authentication authentication
) {

    List<AttendeeResponse> attendees =
            eventService.getEventAttendees(
                    eventId,
                    authentication.getName()
            );

    StringBuilder csv = new StringBuilder();

    csv.append("Booking ID,Booking Reference,Attendee Name,")
            .append("Attendee Email,Ticket Type,Quantity,")
            .append("Booking Status,Booking Date\n");

    for (AttendeeResponse attendee : attendees) {

        csv.append(attendee.bookingId()).append(",");
        csv.append(attendee.bookingReference()).append(",");
        csv.append("\"").append(attendee.attendeeName()).append("\",");
        csv.append("\"").append(attendee.attendeeEmail()).append("\",");
        csv.append("\"").append(attendee.ticketTypeName()).append("\",");
        csv.append(attendee.quantity()).append(",");
        csv.append(attendee.bookingStatus()).append(",");
        csv.append(attendee.bookingDate()).append("\n");
    }

    byte[] fileBytes = csv.toString()
            .getBytes(StandardCharsets.UTF_8);

    HttpHeaders headers = new HttpHeaders();

    headers.setContentType(
            MediaType.parseMediaType("text/csv")
    );

    headers.setContentDispositionFormData(
            "attachment",
            "event-" + eventId + "-attendees.csv"
    );

    headers.setContentLength(fileBytes.length);

    return ResponseEntity.ok()
            .headers(headers)
            .body(fileBytes);
}

}