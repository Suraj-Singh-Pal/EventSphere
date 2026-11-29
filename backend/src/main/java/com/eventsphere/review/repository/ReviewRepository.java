package com.eventsphere.review.repository;

import com.eventsphere.review.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    boolean existsByUser_IdAndEvent_Id(Long userId, Long eventId);

    Optional<Review> findByUser_IdAndEvent_Id(Long userId, Long eventId);

    Optional<Review> findByIdAndUser_Id(Long reviewId, Long userId);

    List<Review> findByEvent_IdOrderByCreatedAtDesc(Long eventId);

    List<Review> findByUser_IdOrderByCreatedAtDesc(Long userId);

    long countByEvent_Id(Long eventId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.event.id = :eventId")
Double findAverageRatingByEventId(@Param("eventId") Long eventId);
}