package com.eventsphere.activitylog.service;

import com.eventsphere.activitylog.EventActivityLog;
import com.eventsphere.activitylog.dto.EventActivityLogResponse;
import com.eventsphere.activitylog.repository.EventActivityLogRepository;
import com.eventsphere.event.entity.Event;
import com.eventsphere.user.entity.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.user.repository.UserRepository;
import com.eventsphere.common.exception.ResourceNotFoundException;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class EventActivityLogService {

    private final EventActivityLogRepository activityLogRepository;
    private final EventRepository eventRepository;
private final UserRepository userRepository;

    public EventActivityLogService(
        EventActivityLogRepository activityLogRepository,
        EventRepository eventRepository,
        UserRepository userRepository
) {
    this.activityLogRepository = activityLogRepository;
    this.eventRepository = eventRepository;
    this.userRepository = userRepository;
}

    @Transactional
    public void logActivity(
            String action,
            String description,
            User user,
            Event event
    ) {

        EventActivityLog log = new EventActivityLog(
                action,
                description,
                user,
                event,
                LocalDateTime.now()
        );

        activityLogRepository.save(log);
    }

    @Transactional(readOnly = true)
public List<EventActivityLogResponse> getEventActivities(
        Long eventId,
        String organizerEmail
) {

    User organizer = userRepository.findByEmail(organizerEmail)
            .orElseThrow(() -> new ResourceNotFoundException(
                    "Organizer not found"
            ));

    Event event = eventRepository.findByIdAndOrganizer_Id(
            eventId,
            organizer.getId()
    ).orElseThrow(() -> new ResourceNotFoundException(
            "Event not found"
    ));

    return activityLogRepository
            .findByEvent_IdOrderByCreatedAtDesc(event.getId())
            .stream()
            .map(log -> new EventActivityLogResponse(
                    log.getId(),
                    log.getAction(),
                    log.getDescription(),
                    log.getEvent().getId(),
                    log.getEvent().getTitle(),
                    log.getPerformedBy() != null
                            ? log.getPerformedBy().getId()
                            : null,
                    log.getPerformedBy() != null
                            ? log.getPerformedBy().getName()
                            : null,
                    log.getCreatedAt()
            ))
            .toList();
}
}