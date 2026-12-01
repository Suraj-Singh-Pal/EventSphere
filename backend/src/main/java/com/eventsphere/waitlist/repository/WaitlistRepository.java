
package com.eventsphere.waitlist.repository;

import com.eventsphere.waitlist.entity.WaitlistEntry;
import com.eventsphere.waitlist.entity.WaitlistStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import jakarta.persistence.LockModeType;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;


@Repository
public interface WaitlistRepository extends JpaRepository<WaitlistEntry, Long> {

    List<WaitlistEntry> findByUser_EmailOrderByCreatedAtAsc(String email);

    List<WaitlistEntry> findByTicketType_IdAndStatusOrderByCreatedAtAsc(
            Long ticketTypeId,
            WaitlistStatus status
    );

    Optional<WaitlistEntry> findByUser_EmailAndTicketType_Id(
            String email,
            Long ticketTypeId
    );

    boolean existsByUser_EmailAndTicketType_IdAndStatus(
            String email,
            Long ticketTypeId,
            WaitlistStatus status
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT w FROM WaitlistEntry w
            WHERE w.ticketType.id = :ticketTypeId
            AND w.status = :status
            ORDER BY w.createdAt ASC, w.id ASC
            """)
    List<WaitlistEntry> findWaitingEntriesWithLock(
            @Param("ticketTypeId") Long ticketTypeId,
            @Param("status") WaitlistStatus status
    );

    Optional<WaitlistEntry> findByBooking_Id(Long bookingId);

    List<WaitlistEntry> findByStatusAndOfferExpiresAtBefore(
        WaitlistStatus status,
        LocalDateTime time
);
}
