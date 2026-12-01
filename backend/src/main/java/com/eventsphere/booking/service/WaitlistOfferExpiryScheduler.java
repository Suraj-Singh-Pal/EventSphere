package com.eventsphere.booking.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class WaitlistOfferExpiryScheduler {

    private final BookingService bookingService;

    public WaitlistOfferExpiryScheduler(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @Scheduled(fixedDelay = 60000)
    public void processExpiredOffers() {
        bookingService.processExpiredWaitlistOffers();
    }
}