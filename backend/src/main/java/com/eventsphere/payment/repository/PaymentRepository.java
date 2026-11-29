
package com.eventsphere.payment.repository;

import com.eventsphere.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.eventsphere.payment.entity.PaymentStatus;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByPaymentReference(String paymentReference);

    List<Payment> findByBooking_Id(Long bookingId);

    List<Payment> findByBooking_User_Email(String email);

    Optional<Payment> findByIdAndBooking_User_Email(
            Long paymentId,
            String email
    );

    @Query("""
        SELECT COALESCE(SUM(p.amount), 0)
        FROM Payment p
        WHERE p.booking.event.organizer.id = :organizerId
        AND p.status = :status
        """)
BigDecimal sumRevenueByOrganizerAndStatus(
        @Param("organizerId") Long organizerId,
        @Param("status") PaymentStatus status
);

}
