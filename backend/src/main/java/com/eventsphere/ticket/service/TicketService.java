package com.eventsphere.ticket.service;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import com.eventsphere.ticket.entity.TicketType;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.ticket.dto.TicketRequest;
import com.eventsphere.ticket.dto.TicketResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketService {

    private final TicketTypeRepository ticketTypeRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public TicketService(
            TicketTypeRepository ticketTypeRepository,
            EventRepository eventRepository,
            UserRepository userRepository
    ) {
        this.ticketTypeRepository = ticketTypeRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    // Create a ticket type for an organizer's event
    public TicketResponse createTicket(
            Long eventId,
            TicketRequest request,
            String organizerEmail
    ) {

        User organizer = userRepository.findByEmail(organizerEmail)
                .orElseThrow(() -> new IllegalArgumentException("Organizer not found"));

        Event event = eventRepository.findByIdAndOrganizer_Id(
                eventId, organizer.getId()
        ).orElseThrow(() -> new IllegalArgumentException(
                "Event not found or you do not own this event"
        ));

        if (event.getStatus() == EventStatus.CANCELLED
                || event.getStatus() == EventStatus.COMPLETED) {
            throw new IllegalStateException(
                    "Tickets cannot be created for cancelled or completed events"
            );
        }

        TicketType ticketType = new TicketType();

        ticketType.setName(request.name());
        ticketType.setDescription(request.description());
        ticketType.setPrice(request.price());
        ticketType.setQuantity(request.quantity());
        ticketType.setSoldCount(0);
        ticketType.setActive(true);
        ticketType.setEvent(event);

        TicketType savedTicket = ticketTypeRepository.save(ticketType);

        return toResponse(savedTicket);
    }

    // Get active ticket types for a public event
    public List<TicketResponse> getEventTickets(Long eventId) {

        Event event = eventRepository.findByIdAndStatus(
                eventId, EventStatus.PUBLISHED
        ).orElseThrow(() -> new IllegalArgumentException(
                "Published event not found"
        ));

        return ticketTypeRepository.findByEvent_IdAndActiveTrue(event.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Get all ticket types for an organizer's event
    public List<TicketResponse> getMyEventTickets(
            Long eventId,
            String organizerEmail
    ) {

        User organizer = userRepository.findByEmail(organizerEmail)
                .orElseThrow(() -> new IllegalArgumentException("Organizer not found"));

        Event event = eventRepository.findByIdAndOrganizer_Id(
                eventId, organizer.getId()
        ).orElseThrow(() -> new IllegalArgumentException(
                "Event not found or you do not own this event"
        ));

        return ticketTypeRepository.findByEvent_Id(event.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Convert entity to DTO
    private TicketResponse toResponse(TicketType ticket) {

        return new TicketResponse(
                ticket.getId(),
                ticket.getName(),
                ticket.getDescription(),
                ticket.getPrice(),
                ticket.getQuantity(),
                ticket.getSoldCount(),
                ticket.getQuantity() - ticket.getSoldCount(),
                ticket.getActive(),
                ticket.getEvent().getId(),
                ticket.getCreatedAt(),
                ticket.getUpdatedAt()
        );
    }
}