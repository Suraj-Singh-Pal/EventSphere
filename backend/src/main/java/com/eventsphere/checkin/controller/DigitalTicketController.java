
package com.eventsphere.checkin.controller;

import com.eventsphere.checkin.dto.DigitalTicketResponse;
import com.eventsphere.checkin.service.DigitalTicketService;
import com.eventsphere.common.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import com.eventsphere.checkin.entity.DigitalTicket;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import com.eventsphere.checkin.service.QrCodeService;
import com.eventsphere.common.exception.ResourceNotFoundException;
import org.springframework.http.MediaType;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tickets")
public class DigitalTicketController {

    private final DigitalTicketService digitalTicketService;
    
    private final DigitalTicketRepository digitalTicketRepository;
    private final QrCodeService qrCodeService;

    
public DigitalTicketController(
        DigitalTicketService digitalTicketService,
        DigitalTicketRepository digitalTicketRepository,
        QrCodeService qrCodeService
) {
    this.digitalTicketService = digitalTicketService;
    this.digitalTicketRepository = digitalTicketRepository;
    this.qrCodeService = qrCodeService;
}

       

    @PostMapping("/bookings/{bookingId}/generate")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<DigitalTicketResponse>> generateTicket(
            @PathVariable Long bookingId,
            Authentication authentication
    ) {

        DigitalTicketResponse response =
                digitalTicketService.generateTicket(
                        bookingId,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Digital ticket generated successfully",
                        response
                )
        );
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<List<DigitalTicketResponse>>> getMyTickets(
            Authentication authentication
    ) {

        List<DigitalTicketResponse> response =
                digitalTicketService.getMyTickets(
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Digital tickets fetched successfully",
                        response
                )
        );
    }

    @GetMapping("/bookings/{bookingId}")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<DigitalTicketResponse>> getMyTicketByBookingId(
            @PathVariable Long bookingId,
            Authentication authentication
    ) {

        DigitalTicketResponse response =
                digitalTicketService.getMyTicketByBookingId(
                        bookingId,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Digital ticket fetched successfully",
                        response
                )
        );
    }

@GetMapping(
        value = "/bookings/{bookingId}/qr",
        produces = MediaType.IMAGE_PNG_VALUE
)
@PreAuthorize("hasRole('ATTENDEE')")
public ResponseEntity<byte[]> getMyTicketQrCode(
        @PathVariable Long bookingId,
        Authentication authentication
) {

    DigitalTicket ticket = digitalTicketRepository
            .findByBooking_Id(bookingId)
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Digital ticket not found"
            ));

    if (!ticket.getBooking().getUser().getEmail()
            .equals(authentication.getName())) {
        throw new ResourceNotFoundException(
                "Digital ticket not found"
        );
    }

    byte[] qrImage = qrCodeService.generateQrCode(
            ticket.getTicketCode()
    );

    return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_PNG)
            .body(qrImage);
}

}
