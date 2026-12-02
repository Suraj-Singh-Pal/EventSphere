package com.eventsphere.booking.repository;

import com.eventsphere.booking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.eventsphere.booking.entity.BookingStatus;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUser_Id(Long userId);

    List<Booking> findByUser_Email(String email);

    Optional<Booking> findByBookingReference(String bookingReference);

    Optional<Booking> findByIdAndUser_Email(Long bookingId, String email);

    List<Booking> findByEvent_Id(Long eventId);

@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT b FROM Booking b WHERE b.id = :bookingId AND b.user.email = :email")
Optional<Booking> findByIdAndUserEmailWithLock(
        @Param("bookingId") Long bookingId,
        @Param("email") String email
);

@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT b FROM Booking b WHERE b.id = :bookingId")
Optional<Booking> findByIdWithLock(
        @Param("bookingId") Long bookingId
);

long countByEvent_Organizer_Id(Long organizerId);

long countByEvent_Organizer_IdAndStatus(
        Long organizerId,
        BookingStatus status
);

@Query("""
        SELECT COALESCE(SUM(b.quantity), 0)
        FROM Booking b
        WHERE b.event.organizer.id = :organizerId
        AND b.status = :status
        """)
Long sumQuantityByOrganizerAndStatus(
        @Param("organizerId") Long organizerId,
        @Param("status") BookingStatus status
);

@Query("""
        SELECT COALESCE(SUM(b.totalAmount), 0)
        FROM Booking b
        WHERE b.event.id = :eventId
        AND b.status = :status
        """)
BigDecimal sumRevenueByEventAndStatus(
        @Param("eventId") Long eventId,
        @Param("status") BookingStatus status
);

@Query("""
        SELECT COALESCE(SUM(b.totalAmount), 0)
        FROM Booking b
        WHERE b.ticketType.id = :ticketTypeId
        AND b.status = :status
        """)
BigDecimal sumRevenueByTicketTypeAndStatus(
        @Param("ticketTypeId") Long ticketTypeId,
        @Param("status") BookingStatus status
);

@Query("SELECT COUNT(b) FROM Booking b")
Long countTotalBookings();

@Query("SELECT COUNT(b) FROM Booking b WHERE b.status = :status")
Long countBookingsByStatus(@Param("status") BookingStatus status);

@Query("SELECT COALESCE(SUM(b.quantity), 0) FROM Booking b WHERE b.status = :status")
Long sumTicketsByStatus(@Param("status") BookingStatus status);

@Query("SELECT COALESCE(SUM(b.totalAmount), 0) FROM Booking b WHERE b.status = :status")
BigDecimal sumRevenueByStatus(@Param("status") BookingStatus status);

@Query("""
        SELECT b FROM Booking b
        WHERE b.status = :status
        AND b.createdAt <= :cutoff
        """)
List<Booking> findBookingsForExpiration(
        @Param("status") BookingStatus status,
        @Param("cutoff") LocalDateTime cutoff
);

@Query("""
        SELECT b FROM Booking b
        WHERE b.status = :status
        AND b.event.startDateTime BETWEEN :start AND :end
        """)
List<Booking> findConfirmedBookingsForEventReminders(
        @Param("status") BookingStatus status,
        @Param("start") LocalDateTime start,
        @Param("end") LocalDateTime end
);

}

