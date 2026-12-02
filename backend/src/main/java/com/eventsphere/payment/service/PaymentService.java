
package com.eventsphere.payment.service;

import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.common.exception.ResourceNotFoundException;
import com.eventsphere.payment.dto.PaymentRequest;
import com.eventsphere.payment.dto.PaymentResponse;
import com.eventsphere.payment.dto.MockPaymentRequest;
import com.eventsphere.payment.entity.Payment;
import com.eventsphere.payment.entity.PaymentStatus;
import com.eventsphere.payment.repository.PaymentRepository;
import jakarta.persistence.LockModeType;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.notification.service.NotificationService;
import java.util.UUID;
import com.eventsphere.waitlist.service.WaitlistService;
import com.eventsphere.activitylog.service.EventActivityLogService;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;
    private final WaitlistService waitlistService;
    private final EventActivityLogService eventActivityLogService;

    @PersistenceContext
    private EntityManager entityManager;

    public PaymentService(
        PaymentRepository paymentRepository,
        BookingRepository bookingRepository,
        NotificationService notificationService,
        WaitlistService waitlistService,
        EventActivityLogService eventActivityLogService
) {
    this.paymentRepository = paymentRepository;
    this.bookingRepository = bookingRepository;
    this.notificationService = notificationService;
    this.waitlistService = waitlistService;
    this.eventActivityLogService = eventActivityLogService;
}

    @Transactional
    public PaymentResponse initiatePayment(
            PaymentRequest request,
            String userEmail
    ) {

        Booking booking = bookingRepository
                .findByIdAndUserEmailWithLock(
                        request.bookingId(),
                        userEmail
                )
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found"
                ));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new IllegalStateException(
                    "Only pending bookings can be paid"
            );
        }

        boolean paymentAlreadyExists = paymentRepository
                .findByBooking_Id(booking.getId())
                .stream()
                .anyMatch(payment ->
                        payment.getStatus() == PaymentStatus.PENDING
                        || payment.getStatus() == PaymentStatus.SUCCESS
                );

        if (paymentAlreadyExists) {
            throw new IllegalStateException(
                    "A pending or successful payment already exists for this booking"
            );
        }

        Payment payment = new Payment(
                UUID.randomUUID().toString(),
                booking.getTotalAmount(),
                PaymentStatus.PENDING,
                "MOCK",
                booking
        );

        Payment savedPayment = paymentRepository.save(payment);

        return toResponse(savedPayment);
    }

    @Transactional
    public PaymentResponse processMockPayment(
            Long paymentId,
            MockPaymentRequest request,
            String userEmail
    ) {

        Payment payment = paymentRepository
                .findByIdAndBooking_User_Email(
                        paymentId,
                        userEmail
                )
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Payment not found"
                ));

        // Lock the payment record before processing
        Payment lockedPayment = entityManager.find(
                Payment.class,
                paymentId,
                LockModeType.PESSIMISTIC_WRITE
        );

        if (lockedPayment == null) {
            throw new ResourceNotFoundException(
                    "Payment not found"
            );
        }

        payment = lockedPayment;

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new IllegalStateException(
                    "Only pending payments can be processed"
            );
        }

        Booking booking = bookingRepository
                .findByIdAndUserEmailWithLock(
                        payment.getBooking().getId(),
                        userEmail
                )
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found"
                ));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new IllegalStateException(
                    "Only pending bookings can be confirmed"
            );
        }

        if (request.success()) {

    payment.setStatus(PaymentStatus.SUCCESS);
    booking.setStatus(BookingStatus.CONFIRMED);

    eventActivityLogService.logActivity(
            "BOOKING_CONFIRMED",
            "Booking " + booking.getBookingReference()
                    + " was confirmed after successful payment.",
            booking.getUser(),
            booking.getEvent()
    );

    waitlistService.markOfferCompleted(booking.getId());

    notificationService.createNotification(
            booking.getUser().getId(),
            "Payment Successful",
            "Your payment for " + booking.getEvent().getTitle()
                    + " was successful. Your booking is confirmed."
    );

} else {
    payment.setStatus(PaymentStatus.FAILED);
}

        Payment savedPayment = paymentRepository.save(payment);

        return toResponse(savedPayment);
    }


@Transactional(readOnly = true)
public java.util.List<PaymentResponse> getMyPayments(String userEmail) {

    return paymentRepository
            .findByBooking_User_Email(userEmail)
            .stream()
            .map(this::toResponse)
            .toList();
}


    private PaymentResponse toResponse(Payment payment) {

        return new PaymentResponse(
                payment.getId(),
                payment.getPaymentReference(),
                payment.getAmount(),
                payment.getStatus(),
                payment.getPaymentMethod(),
                payment.getBooking().getId(),
                payment.getBooking().getBookingReference(),
                payment.getCreatedAt()
        );
    }
}
