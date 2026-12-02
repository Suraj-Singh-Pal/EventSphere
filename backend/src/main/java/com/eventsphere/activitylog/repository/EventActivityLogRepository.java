package com.eventsphere.activitylog.repository;

import com.eventsphere.activitylog.EventActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventActivityLogRepository
        extends JpaRepository<EventActivityLog, Long> {

    List<EventActivityLog> findByEvent_IdOrderByCreatedAtDesc(Long eventId);

    List<EventActivityLog> findByPerformedBy_IdOrderByCreatedAtDesc(Long userId);
}