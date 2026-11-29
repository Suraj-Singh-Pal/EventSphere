package com.eventsphere.review;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.review.dto.ReviewRequest;
import com.eventsphere.review.dto.ReviewResponse;
import com.eventsphere.review.entity.Review;
import com.eventsphere.review.repository.ReviewRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.checkin.entity.CheckInStatus;
import com.eventsphere.checkin.repository.DigitalTicketRepository;
import java.util.List;
import com.eventsphere.review.dto.ReviewSummaryResponse;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final DigitalTicketRepository digitalTicketRepository;

    public ReviewService(
        ReviewRepository reviewRepository,
        EventRepository eventRepository,
        UserRepository userRepository,
        DigitalTicketRepository digitalTicketRepository) {

    this.reviewRepository = reviewRepository;
    this.eventRepository = eventRepository;
    this.userRepository = userRepository;
    this.digitalTicketRepository = digitalTicketRepository;
}

    @Transactional
    public ReviewResponse createReview(String email, Long eventId, ReviewRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        boolean attended = digitalTicketRepository
        .existsByBooking_User_IdAndBooking_Event_IdAndCheckInStatus(
                user.getId(),
                eventId,
                CheckInStatus.CHECKED_IN
        );

if (!attended) {
    throw new IllegalArgumentException(
            "You can review this event only after checking in"
    );
}

        if (reviewRepository.existsByUser_IdAndEvent_Id(user.getId(), eventId)) {
            throw new IllegalArgumentException("You have already reviewed this event");
        }

        Review review = new Review(
                user,
                event,
                request.rating(),
                request.comment()
        );

        Review savedReview = reviewRepository.save(review);

        return toResponse(savedReview);
    }

    @Transactional
public ReviewResponse updateReview(
        String email,
        Long reviewId,
        ReviewRequest request) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found"));

    Review review = reviewRepository.findByIdAndUser_Id(reviewId, user.getId())
            .orElseThrow(() -> new IllegalArgumentException("Review not found"));

    review.setRating(request.rating());
    review.setComment(request.comment());

    Review updatedReview = reviewRepository.save(review);

    return toResponse(updatedReview);
}

@Transactional
public void deleteReview(String email, Long reviewId) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found"));

    Review review = reviewRepository.findByIdAndUser_Id(reviewId, user.getId())
            .orElseThrow(() -> new IllegalArgumentException("Review not found"));

    reviewRepository.delete(review);
}


    @Transactional(readOnly = true)
public List<ReviewResponse> getEventReviews(Long eventId) {

    if (!eventRepository.existsById(eventId)) {
        throw new IllegalArgumentException("Event not found");
    }

    return reviewRepository.findByEvent_IdOrderByCreatedAtDesc(eventId)
            .stream()
            .map(this::toResponse)
            .toList();
}

@Transactional(readOnly = true)
public ReviewSummaryResponse getReviewSummary(Long eventId) {

    if (!eventRepository.existsById(eventId)) {
        throw new IllegalArgumentException("Event not found");
    }

    Double averageRating = reviewRepository.findAverageRatingByEventId(eventId);

    long totalReviews = reviewRepository.countByEvent_Id(eventId);

    return new ReviewSummaryResponse(
            eventId,
            averageRating != null
                    ? Math.round(averageRating * 100.0) / 100.0
                    : 0.0,
            totalReviews
    );
}

    private ReviewResponse toResponse(Review review) {

        return new ReviewResponse(
                review.getId(),
                review.getEvent().getId(),
                review.getEvent().getTitle(),
                review.getUser().getId(),
                review.getUser().getName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                review.getUpdatedAt()
        );
    }
}