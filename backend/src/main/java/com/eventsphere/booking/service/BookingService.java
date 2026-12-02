package com.eventsphere.booking.service;

import com.eventsphere.booking.dto.BookingRequest;
import com.eventsphere.booking.dto.BookingResponse;
import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.ticket.entity.TicketType;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.math.BigDecimal;
import java.util.UUID;
import com.eventsphere.common.exception.ResourceNotFoundException;
import com.eventsphere.notification.service.NotificationService;
import com.eventsphere.notification.entity.Notification;
import com.eventsphere.waitlist.service.WaitlistService;
import com.eventsphere.waitlist.entity.WaitlistEntry;
import com.eventsphere.waitlist.entity.WaitlistStatus;
import java.time.LocalDateTime;
import com.eventsphere.payment.entity.Payment;
import com.eventsphere.payment.entity.PaymentStatus;
import com.eventsphere.payment.repository.PaymentRepository;
import com.eventsphere.coupon.Coupon;
import com.eventsphere.coupon.CouponService;
import com.eventsphere.activitylog.service.EventActivityLogService;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final TicketTypeRepository ticketTypeRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final WaitlistService waitlistService;
    private final CouponService couponService;
    private final PaymentRepository paymentRepository;
    private final EventActivityLogService eventActivityLogService;

    public BookingService(
        BookingRepository bookingRepository,
        TicketTypeRepository ticketTypeRepository,
        EventRepository eventRepository,
        UserRepository userRepository,
        NotificationService notificationService,
        WaitlistService waitlistService,
        CouponService couponService,
        PaymentRepository paymentRepository,
        EventActivityLogService eventActivityLogService
) {
    this.bookingRepository = bookingRepository;
    this.ticketTypeRepository = ticketTypeRepository;
    this.eventRepository = eventRepository;
    this.userRepository = userRepository;
    this.notificationService = notificationService;
    this.waitlistService = waitlistService;
    this.couponService = couponService;
    this.paymentRepository = paymentRepository;
    this.eventActivityLogService = eventActivityLogService;
}

    // Create a booking
    @Transactional
    public BookingResponse createBooking(
            BookingRequest request,
            String userEmail
    ) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException(
                        "User not found"
                ));

        TicketType ticketType = ticketTypeRepository.findByIdWithLock(
        request.ticketTypeId()
).orElseThrow(() -> new ResourceNotFoundException(
        "Ticket type not found"
));

        Event event = eventRepository.findByIdAndStatus(
                ticketType.getEvent().getId(),
                EventStatus.PUBLISHED
        ).orElseThrow(() -> new IllegalArgumentException(
                "Published event not found"
        ));

        if (!ticketType.getActive()) {
            throw new IllegalStateException(
                    "This ticket type is inactive"
            );
        }

        if (request.quantity() > ticketType.getQuantity()
                - ticketType.getSoldCount()) {
            throw new IllegalStateException(
                    "Insufficient tickets available"
            );
        }

        // Calculate original booking amount
BigDecimal originalAmount = ticketType.getPrice()
        .multiply(BigDecimal.valueOf(request.quantity()));

BigDecimal discountAmount = BigDecimal.ZERO;
BigDecimal totalAmount = originalAmount;

com.eventsphere.coupon.Coupon appliedCoupon = null;

// Apply coupon if provided
if (request.couponCode() != null
        && !request.couponCode().isBlank()) {

    com.eventsphere.coupon.CouponApplicationResult couponResult =
            couponService.applyCoupon(
                    request.couponCode(),
                    originalAmount
            );

    appliedCoupon = couponResult.coupon();
    discountAmount = couponResult.discountAmount();
    totalAmount = couponResult.finalAmount();
}

        // Reserve ticket inventory
        ticketType.setSoldCount(
                ticketType.getSoldCount() + request.quantity()
        );

        ticketTypeRepository.save(ticketType);

        // Create booking
        Booking booking = new Booking();

        booking.setBookingReference(
                UUID.randomUUID().toString()
        );

        booking.setQuantity(request.quantity());
booking.setTotalAmount(totalAmount);
booking.setOriginalAmount(originalAmount);
booking.setDiscountAmount(discountAmount);
booking.setCoupon(appliedCoupon);
booking.setStatus(BookingStatus.PENDING);
        booking.setUser(user);
        booking.setEvent(event);
        booking.setTicketType(ticketType);

        Booking savedBooking = bookingRepository.save(booking);

eventActivityLogService.logActivity(
        "BOOKING_CREATED",
        "Booking " + savedBooking.getBookingReference()
                + " was created for " + savedBooking.getQuantity()
                + " ticket(s).",
        user,
        event
);

notificationService.createNotification(
        user.getId(),
        "Booking Initiated",
        "Your booking for " + event.getTitle()
                + " has been initiated. Complete payment to confirm your booking."
);

return toResponse(savedBooking);
    }

    // Get all bookings of the logged-in attendee
public List<BookingResponse> getMyBookings(String userEmail) {

    return bookingRepository.findByUser_Email(userEmail)
            .stream()
            .map(this::toResponse)
            .toList();
}

// Get a specific booking of the logged-in attendee
public BookingResponse getMyBookingById(
        Long bookingId,
        String userEmail
) {

    Booking booking = bookingRepository.findByIdAndUser_Email(
            bookingId, userEmail
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Booking not found"
    ));

    return toResponse(booking);
}

// Cancel a pending booking and restore ticket inventory
@Transactional
public BookingResponse cancelBooking(
        Long bookingId,
        String userEmail
) {
    return cancelBookingInternal(
            bookingId,
            userEmail,
            "BOOKING_CANCELLED"
    );
}

private BookingResponse cancelBookingInternal(
        Long bookingId,
        String userEmail,
        String activityAction
) {

    Booking booking = bookingRepository.findByIdAndUserEmailWithLock(
            bookingId, userEmail
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Booking not found"
    ));

    if (booking.getStatus() != BookingStatus.PENDING) {
        throw new IllegalStateException(
                "Only pending bookings can be cancelled"
        );
    }

    TicketType ticketType = ticketTypeRepository.findByIdWithLock(
            booking.getTicketType().getId()
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Ticket type not found"
    ));

    // Restore inventory
    ticketType.setSoldCount(
            ticketType.getSoldCount() - booking.getQuantity()
    );

    ticketTypeRepository.save(ticketType);

// Mark pending payments as failed when booking is cancelled
List<Payment> payments = paymentRepository.findByBooking_Id(
        booking.getId()
);

for (Payment payment : payments) {
    if (payment.getStatus() == PaymentStatus.PENDING) {
        payment.setStatus(PaymentStatus.FAILED);
        paymentRepository.save(payment);
    }
}

    // Update booking status
    booking.setStatus(BookingStatus.CANCELLED);
    // Mark pending payments as failed when booking is cancelled


    // Release coupon usage if a coupon was applied
if (booking.getCoupon() != null) {
    couponService.releaseCouponUsage(booking.getCoupon());
}

    Booking cancelledBooking = bookingRepository.save(booking);
    eventActivityLogService.logActivity(
        activityAction,
        "Booking " + booking.getBookingReference()
                + (activityAction.equals("BOOKING_EXPIRED")
                        ? " expired automatically."
                        : " was cancelled."),
        booking.getUser(),
        booking.getEvent()
);

// Process waitlist after inventory is released
processWaitlistForTicketType(ticketType.getId());

return toResponse(cancelledBooking);
}

@Transactional
public void cancelConfirmedBookingAfterRefund(Long bookingId) {

    Booking booking = bookingRepository.findByIdWithLock(bookingId)
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Booking not found"
            ));

    if (booking.getStatus() != BookingStatus.CONFIRMED) {
        throw new IllegalStateException(
                "Only confirmed bookings can be cancelled after refund"
        );
    }

    TicketType ticketType = ticketTypeRepository.findByIdWithLock(
            booking.getTicketType().getId()
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Ticket type not found"
    ));

    // Restore ticket inventory
    ticketType.setSoldCount(
            ticketType.getSoldCount() - booking.getQuantity()
    );

    ticketTypeRepository.save(ticketType);

    // Release coupon usage if applied
    if (booking.getCoupon() != null) {
        couponService.releaseCouponUsage(booking.getCoupon());
    }

    // Cancel booking after refund
    booking.setStatus(BookingStatus.CANCELLED);
    bookingRepository.save(booking);

    // Process waitlist after inventory release
    processWaitlistForTicketType(ticketType.getId());
}

@Transactional
public void processWaitlistForTicketType(Long ticketTypeId) {

    TicketType ticketType = ticketTypeRepository.findByIdWithLock(
            ticketTypeId
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Ticket type not found"
    ));

    if (!ticketType.getActive()) {
        return;
    }

    if (ticketType.getQuantity() - ticketType.getSoldCount() <= 0) {
        return;
    }

    List<com.eventsphere.waitlist.entity.WaitlistEntry> entries =
            waitlistService.getWaitingEntriesForProcessing(ticketTypeId);

    if (entries.isEmpty()) {
        return;
    }

    var entry = entries.get(0);

    User user = entry.getUser();
    Event event = ticketType.getEvent();

    // Reserve one ticket
    ticketType.setSoldCount(ticketType.getSoldCount() + 1);
    ticketTypeRepository.save(ticketType);

    // Create pending booking
    Booking booking = new Booking();

    booking.setBookingReference(UUID.randomUUID().toString());
    booking.setQuantity(1);
    booking.setTotalAmount(ticketType.getPrice());
    booking.setStatus(BookingStatus.PENDING);
    booking.setUser(user);
    booking.setEvent(event);
    booking.setTicketType(ticketType);

    Booking savedBooking = bookingRepository.save(booking);

    // Mark waitlist entry as offered
    entry.setStatus(
            com.eventsphere.waitlist.entity.WaitlistStatus.OFFERED
    );

    entry.setBooking(savedBooking);
    entry.setOfferedAt(java.time.LocalDateTime.now());
    entry.setOfferExpiresAt(
            java.time.LocalDateTime.now().plusHours(24)
    );

    waitlistService.saveEntry(entry);

    notificationService.createNotification(
            user.getId(),
            "Ticket Offer Available",
            "A ticket is now reserved for you for "
                    + event.getTitle()
                    + ". Complete payment within 24 hours."
    );
}

    // Convert booking entity to response DTO
    private BookingResponse toResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getBookingReference(),
                booking.getQuantity(),
                booking.getTotalAmount(),
                booking.getStatus(),
                booking.getEvent().getId(),
                booking.getEvent().getTitle(),
                booking.getTicketType().getId(),
                booking.getTicketType().getName(),
                booking.getCreatedAt()
        );
    }

    @Transactional
public void expirePendingBookings() {

    LocalDateTime cutoff = LocalDateTime.now().minusMinutes(15);

    System.out.println(">>> EXPIRY METHOD CALLED <<<");
    System.out.println(">>> CUTOFF: " + cutoff);

    List<Booking> expiredBookings =
            bookingRepository.findBookingsForExpiration(
                    BookingStatus.PENDING,
                    cutoff
            );

    for (Booking booking : expiredBookings) {

        try {
            cancelBookingInternal(
        booking.getId(),
        booking.getUser().getEmail(),
        "BOOKING_EXPIRED"
);

        } catch (IllegalStateException exception) {
            // Booking may have changed while expiry is processing.
        }
    }
}

    @Transactional
public void processExpiredWaitlistOffers() {

    List<WaitlistEntry> expiredOffers =
            waitlistService.getExpiredOffers(LocalDateTime.now());

    for (WaitlistEntry entry : expiredOffers) {

        if (entry.getStatus() != WaitlistStatus.OFFERED) {
            continue;
        }

        if (entry.getBooking() == null) {
            entry.setStatus(WaitlistStatus.CANCELLED);
            waitlistService.saveEntry(entry);
            continue;
        }

        Booking offeredBooking = entry.getBooking();

        if (offeredBooking.getStatus() == BookingStatus.CONFIRMED) {
            entry.setStatus(WaitlistStatus.COMPLETED);
            waitlistService.saveEntry(entry);
            continue;
        }

        if (offeredBooking.getStatus() == BookingStatus.CANCELLED) {
            entry.setStatus(WaitlistStatus.CANCELLED);
            waitlistService.saveEntry(entry);
            continue;
        }

        if (offeredBooking.getStatus() != BookingStatus.PENDING) {
            continue;
        }

        try {
            cancelBooking(
                    offeredBooking.getId(),
                    entry.getUser().getEmail()
            );

            entry.setStatus(WaitlistStatus.CANCELLED);
            waitlistService.saveEntry(entry);

        } catch (IllegalStateException exception) {
            // Booking may have changed while expiry was processing.
            // Leave the entry untouched for the next consistency check.
        }
    }
}

}