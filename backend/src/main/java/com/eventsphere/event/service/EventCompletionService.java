package com.eventsphere.event.service;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EventCompletionService {

    private final EventRepository eventRepository;

    public EventCompletionService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Transactional
    public int completeExpiredEvents() {

        List<Event> expiredEvents = eventRepository
                .findByStatusAndEndDateTimeBefore(
                        EventStatus.PUBLISHED,
                        LocalDateTime.now()
                );

        for (Event event : expiredEvents) {
            event.setStatus(EventStatus.COMPLETED);
        }

        eventRepository.saveAll(expiredEvents);

        return expiredEvents.size();
    }
}