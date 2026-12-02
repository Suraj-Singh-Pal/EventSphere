package com.eventsphere.booking.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class PendingBookingExpiryScheduler {

    private final BookingService bookingService;

    public PendingBookingExpiryScheduler(
            BookingService bookingService
    ) {
        this.bookingService = bookingService;
        System.out.println(">>> BOOKING EXPIRY SCHEDULER BEAN CREATED <<<");
    }

    @Scheduled(fixedRate = 60000)
    public void expirePendingBookings() {

        System.out.println(">>> BOOKING EXPIRY SCHEDULER FIRED <<<");

        try {
            bookingService.expirePendingBookings();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}