package com.eventsphere.qna;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.qna.dto.EventQuestionResponse;
import com.eventsphere.qna.dto.QuestionRequest;
import com.eventsphere.qna.entity.EventQuestion;
import com.eventsphere.qna.repository.EventQuestionRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EventQuestionService {

    private final EventQuestionRepository questionRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public EventQuestionService(
            EventQuestionRepository questionRepository,
            EventRepository eventRepository,
            UserRepository userRepository
    ) {
        this.questionRepository = questionRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public EventQuestionResponse askQuestion(String email, Long eventId, QuestionRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        if (event.getStatus() != com.eventsphere.event.entity.EventStatus.PUBLISHED) {
            throw new IllegalArgumentException("Questions can only be asked on published events");
        }

        EventQuestion question = new EventQuestion(
                user,
                event,
                request.question().trim()
        );

        EventQuestion savedQuestion = questionRepository.save(question);

        return toResponse(savedQuestion);
    }

    @Transactional(readOnly = true)
    public List<EventQuestionResponse> getEventQuestions(Long eventId) {

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new IllegalArgumentException("Event not found"));

        return questionRepository.findByEvent_IdOrderByCreatedAtDesc(event.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<EventQuestionResponse> getMyQuestions(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return questionRepository.findByUser_IdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public EventQuestionResponse answerQuestion(
            String email,
            Long questionId,
            String answer
    ) {

        User organizer = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        EventQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));

        if (!question.getEvent().getOrganizer().getId().equals(organizer.getId())) {
            throw new IllegalArgumentException("You are not the organizer of this event");
        }

        question.setAnswer(answer.trim());

        return toResponse(questionRepository.save(question));
    }

    @Transactional
    public void deleteQuestion(String email, Long questionId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        EventQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));

        boolean questionOwner = question.getUser().getId().equals(user.getId());

        boolean eventOrganizer = question.getEvent()
                .getOrganizer()
                .getId()
                .equals(user.getId());

        if (!questionOwner && !eventOrganizer) {
            throw new IllegalArgumentException("You are not allowed to delete this question");
        }

        questionRepository.delete(question);
    }

    private EventQuestionResponse toResponse(EventQuestion question) {

        return new EventQuestionResponse(
                question.getId(),
                question.getEvent().getId(),
                question.getEvent().getTitle(),
                question.getUser().getId(),
                question.getUser().getName(),
                question.getQuestion(),
                question.getAnswer(),
                question.getAnsweredAt(),
                question.getCreatedAt(),
                question.getUpdatedAt()
        );
    }
}