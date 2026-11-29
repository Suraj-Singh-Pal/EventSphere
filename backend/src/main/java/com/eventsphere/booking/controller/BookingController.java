package com.eventsphere.booking.controller;

import com.eventsphere.booking.dto.BookingRequest;
import com.eventsphere.booking.dto.BookingResponse;
import com.eventsphere.booking.service.BookingService;
import com.eventsphere.common.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Create booking
    @PostMapping
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication
    ) {

        BookingResponse booking = bookingService.createBooking(
                request,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Booking created successfully",
                        booking
                ));
    }

    // Get all bookings of logged-in attendee
@GetMapping("/my")
@PreAuthorize("hasRole('ATTENDEE')")
public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(
        Authentication authentication
) {

    List<BookingResponse> bookings = bookingService.getMyBookings(
            authentication.getName()
    );

    return ResponseEntity.ok(
            ApiResponse.success(
                    "Bookings fetched successfully",
                    bookings
            )
    );
}

// Get specific booking belonging to logged-in attendee
@GetMapping("/{bookingId}")
@PreAuthorize("hasRole('ATTENDEE')")
public ResponseEntity<ApiResponse<BookingResponse>> getMyBookingById(
        @PathVariable Long bookingId,
        Authentication authentication
) {

    BookingResponse booking = bookingService.getMyBookingById(
            bookingId,
            authentication.getName()
    );

    return ResponseEntity.ok(
            ApiResponse.success(
                    "Booking fetched successfully",
                    booking
            )
    );
}

// Cancel a pending booking
@PatchMapping("/{bookingId}/cancel")
@PreAuthorize("hasRole('ATTENDEE')")
public ResponseEntity<ApiResponse<BookingResponse>> cancelBooking(
        @PathVariable Long bookingId,
        Authentication authentication
) {

    BookingResponse booking = bookingService.cancelBooking(
            bookingId,
            authentication.getName()
    );

    return ResponseEntity.ok(
            ApiResponse.success(
                    "Booking cancelled successfully",
                    booking
            )
    );
}

}