
package com.eventsphere.ticket.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.ticket.dto.TicketRequest;
import com.eventsphere.ticket.dto.TicketResponse;
import com.eventsphere.ticket.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/events/{eventId}/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    // Organizer creates ticket type
    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse<TicketResponse>> createTicket(
            @PathVariable Long eventId,
            @Valid @RequestBody TicketRequest request,
            Authentication authentication
    ) {

        TicketResponse ticket = ticketService.createTicket(
                eventId,
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Ticket type created successfully",
                        ticket
                ));
    }

    // Public: Get active ticket types of published event
    @GetMapping
    public ResponseEntity<ApiResponse<List<TicketResponse>>> getEventTickets(
            @PathVariable Long eventId
    ) {

        List<TicketResponse> tickets =
                ticketService.getEventTickets(eventId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Ticket types fetched successfully",
                        tickets
                )
        );
    }

    // Organizer: Get all ticket types of own event
    @GetMapping("/my")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse<List<TicketResponse>>> getMyEventTickets(
            @PathVariable Long eventId,
            Authentication authentication
    ) {

        List<TicketResponse> tickets =
                ticketService.getMyEventTickets(
                        eventId,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Your event ticket types fetched successfully",
                        tickets
                )
        );
    }
}
