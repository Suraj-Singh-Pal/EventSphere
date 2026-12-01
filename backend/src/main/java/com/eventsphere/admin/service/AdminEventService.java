package com.eventsphere.admin.service;

import com.eventsphere.admin.dto.AdminEventResponse;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.common.exception.ResourceNotFoundException;
import java.util.List;
import com.eventsphere.event.service.EventService;


@Service
public class AdminEventService {

    private final EventRepository eventRepository;
    private final EventService eventService;

    public AdminEventService(
        EventRepository eventRepository,
        EventService eventService) {

    this.eventRepository = eventRepository;
    this.eventService = eventService;
}

    @Transactional(readOnly = true)
    public List<AdminEventResponse> getAllEvents() {

        return eventRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public AdminEventResponse getEventById(Long eventId) {

    Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    return mapToResponse(event);
}

    @Transactional
public AdminEventResponse cancelEvent(Long eventId) {

    eventService.cancelEventByAdmin(eventId);

    Event cancelledEvent = eventRepository.findById(eventId)
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    return mapToResponse(cancelledEvent);
}

    private AdminEventResponse mapToResponse(Event event) {

        return new AdminEventResponse(
                event.getId(),
                event.getTitle(),
                event.getCategory(),
                event.getVenue(),
                event.getCity(),
                event.getStartDateTime(),
                event.getEndDateTime(),
                event.getTotalCapacity(),
                event.getStatus(),
                event.getOrganizer().getId(),
                event.getOrganizer().getName(),
                event.getOrganizer().getEmail(),
                event.getCreatedAt()
        );
    }
}