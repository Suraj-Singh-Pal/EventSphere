package com.eventsphere.review;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.review.dto.ReviewRequest;
import com.eventsphere.review.dto.ReviewResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.eventsphere.review.dto.ReviewSummaryResponse;

@RestController
@RequestMapping("/api/v1/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/events/{eventId}")
    public ResponseEntity<ApiResponse<ReviewResponse>> createReview(
            @PathVariable Long eventId,
            @Valid @RequestBody ReviewRequest request,
            Authentication authentication) {

        ReviewResponse response = reviewService.createReview(
                authentication.getName(),
                eventId,
                request
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Review submitted successfully", response));
    }

@GetMapping("/events/{eventId}")
public ResponseEntity<ApiResponse<java.util.List<ReviewResponse>>> getEventReviews(
        @PathVariable Long eventId) {

    java.util.List<ReviewResponse> reviews =
            reviewService.getEventReviews(eventId);

    return ResponseEntity.ok(
            ApiResponse.success("Event reviews fetched successfully", reviews)
    );
}

@GetMapping("/events/{eventId}/summary")
public ResponseEntity<ApiResponse<ReviewSummaryResponse>> getReviewSummary(
        @PathVariable Long eventId) {

    ReviewSummaryResponse summary = reviewService.getReviewSummary(eventId);

    return ResponseEntity.ok(
            ApiResponse.success("Review summary fetched successfully", summary)
    );
}

@PutMapping("/{reviewId}")
public ResponseEntity<ApiResponse<ReviewResponse>> updateReview(
        @PathVariable Long reviewId,
        @Valid @RequestBody ReviewRequest request,
        Authentication authentication) {

    ReviewResponse response = reviewService.updateReview(
            authentication.getName(),
            reviewId,
            request
    );

    return ResponseEntity.ok(
            ApiResponse.success("Review updated successfully", response)
    );
}

@DeleteMapping("/{reviewId}")
public ResponseEntity<ApiResponse<Void>> deleteReview(
        @PathVariable Long reviewId,
        Authentication authentication) {

    reviewService.deleteReview(
            authentication.getName(),
            reviewId
    );

    return ResponseEntity.ok(
            ApiResponse.success("Review deleted successfully", null)
    );
}

}