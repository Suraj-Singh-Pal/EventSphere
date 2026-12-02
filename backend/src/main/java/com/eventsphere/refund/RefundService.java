
package com.eventsphere.refund;

import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.booking.service.BookingService;
import com.eventsphere.common.exception.ResourceNotFoundException;
import com.eventsphere.payment.entity.Payment;
import com.eventsphere.payment.entity.PaymentStatus;
import com.eventsphere.payment.repository.PaymentRepository;
import com.eventsphere.refund.dto.RefundRequest;
import com.eventsphere.refund.dto.RefundResponse;
import com.eventsphere.refund.entity.Refund;
import com.eventsphere.refund.entity.RefundStatus;
import com.eventsphere.refund.repository.RefundRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RefundService {

    private final RefundRepository refundRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;
    private final BookingService bookingService;

    public RefundService(
            RefundRepository refundRepository,
            BookingRepository bookingRepository,
            PaymentRepository paymentRepository,
            UserRepository userRepository,
            BookingService bookingService
    ) {
        this.refundRepository = refundRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
        this.userRepository = userRepository;
        this.bookingService = bookingService;
    }

    @Transactional
    public RefundResponse requestRefund(
            Long bookingId,
            RefundRequest request,
            String userEmail
    ) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Booking not found"));

        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new IllegalArgumentException(
                    "You are not the owner of this booking");
        }

        if (booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalArgumentException(
                    "Only confirmed bookings can be refunded");
        }

        Payment payment = paymentRepository.findByBooking_Id(bookingId)
                .stream()
                .filter(p -> p.getStatus() == PaymentStatus.SUCCESS)
                .findFirst()
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Successful payment not found"));

        if (refundRepository.findByBooking_Id(bookingId).isPresent()) {
            throw new IllegalArgumentException(
                    "Refund request already exists for this booking");
        }

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Refund refund = new Refund();
        refund.setBooking(booking);
        refund.setPayment(payment);
        refund.setUser(user);
        refund.setReason(request.reason().trim());
        refund.setStatus(RefundStatus.REQUESTED);

        Refund savedRefund = refundRepository.save(refund);

        return toResponse(savedRefund);
    }

    public List<RefundResponse> getMyRefunds(String userEmail) {
        return refundRepository
                .findByUser_EmailOrderByCreatedAtDesc(userEmail)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<RefundResponse> getAllRefunds() {
        return refundRepository
                .findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public RefundResponse approveRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Refund not found"));

        if (refund.getStatus() != RefundStatus.REQUESTED) {
            throw new IllegalArgumentException(
                    "Only requested refunds can be approved");
        }

        refund.setStatus(RefundStatus.APPROVED);
        refund.setProcessedAt(LocalDateTime.now());

        return toResponse(refundRepository.save(refund));
    }

    @Transactional
    public RefundResponse rejectRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Refund not found"));

        if (refund.getStatus() != RefundStatus.REQUESTED) {
            throw new IllegalArgumentException(
                    "Only requested refunds can be rejected");
        }

        refund.setStatus(RefundStatus.REJECTED);
        refund.setProcessedAt(LocalDateTime.now());

        return toResponse(refundRepository.save(refund));
    }

    @Transactional
    public RefundResponse completeRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Refund not found"));

        if (refund.getStatus() != RefundStatus.APPROVED) {
            throw new IllegalArgumentException(
                    "Only approved refunds can be completed");
        }

        // Cancel the confirmed booking and release ticket inventory
        bookingService.cancelConfirmedBookingAfterRefund(
                refund.getBooking().getId()
        );

        // Mark payment as refunded
        Payment payment = refund.getPayment();
        payment.setStatus(PaymentStatus.REFUNDED);
        paymentRepository.save(payment);

        // Mark refund as completed
        refund.setStatus(RefundStatus.REFUNDED);
        refund.setProcessedAt(LocalDateTime.now());

        return toResponse(refundRepository.save(refund));
    }

    private RefundResponse toResponse(Refund refund) {
        return new RefundResponse(
                refund.getId(),
                refund.getBooking().getId(),
                refund.getBooking().getBookingReference(),
                refund.getPayment().getId(),
                refund.getPayment().getPaymentReference(),
                refund.getUser().getId(),
                refund.getUser().getName(),
                refund.getUser().getEmail(),
                refund.getPayment().getAmount(),
                refund.getReason(),
                refund.getStatus(),
                refund.getCreatedAt(),
                refund.getProcessedAt()
        );
    }
}
