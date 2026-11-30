package com.eventsphere.qna;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.qna.dto.AnswerRequest;
import com.eventsphere.qna.dto.EventQuestionResponse;
import com.eventsphere.qna.dto.QuestionRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/qna")
public class EventQuestionController {

    private final EventQuestionService questionService;

    public EventQuestionController(EventQuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping("/events/{eventId}")
    public ResponseEntity<ApiResponse<EventQuestionResponse>> askQuestion(
            @PathVariable Long eventId,
            @Valid @RequestBody QuestionRequest request,
            Authentication authentication
    ) {
        EventQuestionResponse response = questionService.askQuestion(
                authentication.getName(),
                eventId,
                request
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Question submitted successfully", response));
    }

    @GetMapping("/events/{eventId}")
    public ResponseEntity<ApiResponse<List<EventQuestionResponse>>> getEventQuestions(
            @PathVariable Long eventId
    ) {
        List<EventQuestionResponse> response =
                questionService.getEventQuestions(eventId);

        return ResponseEntity.ok(
                ApiResponse.success("Event questions fetched successfully", response)
        );
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<EventQuestionResponse>>> getMyQuestions(
            Authentication authentication
    ) {
        List<EventQuestionResponse> response =
                questionService.getMyQuestions(authentication.getName());

        return ResponseEntity.ok(
                ApiResponse.success("Your questions fetched successfully", response)
        );
    }

    @PutMapping("/{questionId}/answer")
    public ResponseEntity<ApiResponse<EventQuestionResponse>> answerQuestion(
            @PathVariable Long questionId,
            @Valid @RequestBody AnswerRequest request,
            Authentication authentication
    ) {
        EventQuestionResponse response = questionService.answerQuestion(
                authentication.getName(),
                questionId,
                request.answer()
        );

        return ResponseEntity.ok(
                ApiResponse.success("Answer submitted successfully", response)
        );
    }

    @DeleteMapping("/{questionId}")
    public ResponseEntity<ApiResponse<Void>> deleteQuestion(
            @PathVariable Long questionId,
            Authentication authentication
    ) {
        questionService.deleteQuestion(authentication.getName(), questionId);

        return ResponseEntity.ok(
                ApiResponse.success("Question deleted successfully", null)
        );
    }
}