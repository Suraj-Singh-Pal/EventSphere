package com.eventsphere.event.repository;

import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.math.BigDecimal;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByStatus(EventStatus status);

    Optional<Event> findByIdAndStatus(Long id, EventStatus status);

    List<Event> findByOrganizer_Id(Long organizerId);

    Optional<Event> findByIdAndOrganizer_Id(Long id, Long organizerId);

    long countByOrganizer_Id(Long organizerId);

long countByOrganizer_IdAndStatus(
        Long organizerId,
        EventStatus status
);

    @Query("""
        SELECT e FROM Event e
        WHERE e.status = :status
        AND (
    :title IS NULL
    OR LOWER(e.title) LIKE LOWER(CONCAT('%', :title, '%'))
)
        AND (
            :city IS NULL
            OR LOWER(e.city) LIKE LOWER(CONCAT('%', :city, '%'))
        )
        AND (
            :category IS NULL
            OR LOWER(e.category) = LOWER(:category)
        )
        AND (
            :startDate IS NULL
            OR e.startDateTime >= :startDate
        )
        ORDER BY e.startDateTime ASC
        """)
Page<Event> searchPublishedEvents(
        @Param("status") EventStatus status,
        @Param("title") String title,
        @Param("city") String city,
        @Param("category") String category,
        @Param("startDate") LocalDateTime startDate,
        Pageable pageable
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

@Query("SELECT COUNT(e) FROM Event e")
Long countTotalEvents();

@Query("SELECT COUNT(e) FROM Event e WHERE e.status = :status")
Long countEventsByStatus(@Param("status") EventStatus status);

List<Event> findByStatusAndEndDateTimeBefore(
        EventStatus status,
        LocalDateTime endDateTime
);

}