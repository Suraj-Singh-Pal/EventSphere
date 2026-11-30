package com.eventsphere.qna.repository;

import com.eventsphere.qna.entity.EventQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EventQuestionRepository extends JpaRepository<EventQuestion, Long> {

    List<EventQuestion> findByEvent_IdOrderByCreatedAtDesc(Long eventId);

    Optional<EventQuestion> findByIdAndUser_Id(Long questionId, Long userId);

    Optional<EventQuestion> findByIdAndEvent_Organizer_Id(Long questionId, Long organizerId);

    List<EventQuestion> findByUser_IdOrderByCreatedAtDesc(Long userId);
}