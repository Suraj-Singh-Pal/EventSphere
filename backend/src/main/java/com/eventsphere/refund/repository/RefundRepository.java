package com.eventsphere.refund.repository;

import com.eventsphere.refund.entity.Refund;
import com.eventsphere.refund.entity.RefundStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RefundRepository extends JpaRepository<Refund, Long> {

    List<Refund> findByUser_EmailOrderByCreatedAtDesc(String email);

    List<Refund> findAllByOrderByCreatedAtDesc();

    Optional<Refund> findByBooking_Id(Long bookingId);

    Optional<Refund> findByIdAndUser_Email(Long refundId, String email);

    List<Refund> findByStatusOrderByCreatedAtDesc(RefundStatus status);
}