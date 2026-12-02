package com.eventsphere.event.service;

import com.eventsphere.common.exception.DuplicateResourceException;
import com.eventsphere.common.exception.ResourceNotFoundException;
import com.eventsphere.event.dto.EventRequest;
import com.eventsphere.event.dto.EventResponse;
import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.event.dto.EventSearchResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import java.time.LocalDateTime;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.notification.service.NotificationService;
import java.util.List;
import com.eventsphere.payment.entity.Payment;
import com.eventsphere.payment.entity.PaymentStatus;
import com.eventsphere.payment.repository.PaymentRepository;
import com.eventsphere.refund.entity.Refund;
import com.eventsphere.refund.entity.RefundStatus;
import com.eventsphere.refund.repository.RefundRepository;
import com.eventsphere.booking.dto.AttendeeResponse;
import com.eventsphere.activitylog.service.EventActivityLogService;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;
    private final PaymentRepository paymentRepository;
private final RefundRepository refundRepository;
private final EventActivityLogService eventActivityLogService;

    public EventService(
        EventRepository eventRepository,
        UserRepository userRepository,
        BookingRepository bookingRepository,
        NotificationService notificationService,
        PaymentRepository paymentRepository,
        RefundRepository refundRepository,
        EventActivityLogService eventActivityLogService
) {

    this.eventRepository = eventRepository;
    this.userRepository = userRepository;
    this.bookingRepository = bookingRepository;
    this.notificationService = notificationService;
    this.paymentRepository = paymentRepository;
    this.refundRepository = refundRepository;
    this.eventActivityLogService = eventActivityLogService;
}

    @Transactional
    public EventResponse createEvent(EventRequest request, String organizerEmail) {

        User organizer = userRepository.findByEmail(organizerEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Organizer not found"));

        validateEventDates(
                request.startDateTime(),
                request.endDateTime()
        );

        Event event = new Event();

        event.setTitle(request.title().trim());
        event.setDescription(request.description().trim());
        event.setCategory(request.category().trim());
        event.setVenue(request.venue().trim());
        event.setCity(request.city().trim());
        event.setStartDateTime(request.startDateTime());
        event.setEndDateTime(request.endDateTime());
        event.setTotalCapacity(request.totalCapacity());
        event.setStatus(EventStatus.DRAFT);
        event.setOrganizer(organizer);

        Event savedEvent = eventRepository.save(event);

eventActivityLogService.logActivity(
        "EVENT_CREATED",
        "Event '" + savedEvent.getTitle() + "' was created as a draft.",
        organizer,
        savedEvent
);

return toResponse(savedEvent);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getPublishedEvents() {

        return eventRepository.findByStatus(EventStatus.PUBLISHED)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public EventResponse getPublishedEventById(Long id) {

        Event event = eventRepository
                .findByIdAndStatus(id, EventStatus.PUBLISHED)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Published event not found"));

        return toResponse(event);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getMyEvents(String organizerEmail) {

        User organizer = userRepository.findByEmail(organizerEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Organizer not found"));

        return eventRepository.findByOrganizer_Id(organizer.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
public EventResponse publishEvent(Long eventId, String organizerEmail) {

    User organizer = userRepository.findByEmail(organizerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Organizer not found"));

    Event event = eventRepository.findByIdAndOrganizer_Id(eventId, organizer.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    if (event.getStatus() != EventStatus.DRAFT) {
        throw new IllegalStateException("Only draft events can be published");
    }

    event.setStatus(EventStatus.PUBLISHED);

    Event savedEvent = eventRepository.save(event);

eventActivityLogService.logActivity(
        "EVENT_PUBLISHED",
        "Event '" + savedEvent.getTitle() + "' was published.",
        organizer,
        savedEvent
);

return toResponse(savedEvent);
}

    @Transactional
public EventResponse updateEvent(Long eventId, EventRequest request, String organizerEmail) {

    User organizer = userRepository.findByEmail(organizerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Organizer not found"));

    Event event = eventRepository.findByIdAndOrganizer_Id(eventId, organizer.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    if (event.getStatus() == EventStatus.CANCELLED
            || event.getStatus() == EventStatus.COMPLETED) {
        throw new IllegalStateException("Cancelled or completed events cannot be updated");
    }

    if (!request.startDateTime().isAfter(java.time.LocalDateTime.now())) {
        throw new IllegalArgumentException("Event start date must be in the future");
    }

    if (!request.endDateTime().isAfter(request.startDateTime())) {
        throw new IllegalArgumentException("Event end date must be after start date");
    }

    event.setTitle(request.title());
    event.setDescription(request.description());
    event.setCategory(request.category());
    event.setVenue(request.venue());
    event.setCity(request.city());
    event.setStartDateTime(request.startDateTime());
    event.setEndDateTime(request.endDateTime());
    event.setTotalCapacity(request.totalCapacity());

    Event updatedEvent = eventRepository.save(event);

eventActivityLogService.logActivity(
        "EVENT_UPDATED",
        "Event '" + updatedEvent.getTitle() + "' was updated.",
        organizer,
        updatedEvent
);

return toResponse(updatedEvent);
}

    @Transactional
public EventResponse cancelEvent(Long eventId, String organizerEmail) {

    User organizer = userRepository.findByEmail(organizerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Organizer not found"));

    Event event = eventRepository.findByIdAndOrganizer_Id(eventId, organizer.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    if (event.getStatus() == EventStatus.CANCELLED) {
        throw new DuplicateResourceException("Event is already cancelled");
    }

    if (event.getStatus() == EventStatus.COMPLETED) {
        throw new IllegalArgumentException("Completed events cannot be cancelled");
    }

    event.setStatus(EventStatus.CANCELLED);

Event cancelledEvent = eventRepository.save(event);

eventActivityLogService.logActivity(
        "EVENT_CANCELLED",
        "Event '" + cancelledEvent.getTitle() + "' was cancelled.",
        organizer,
        cancelledEvent
);

notifyConfirmedAttendees(cancelledEvent);

return toResponse(cancelledEvent);
}

    private void notifyConfirmedAttendees(Event event) {

    List<Booking> bookings = bookingRepository.findByEvent_Id(event.getId());

    for (Booking booking : bookings) {

        if (booking.getStatus() != BookingStatus.CONFIRMED) {
            continue;
        }

        // Find successful payment for this booking
        Payment payment = paymentRepository.findByBooking_Id(booking.getId())
                .stream()
                .filter(p -> p.getStatus() == PaymentStatus.SUCCESS)
                .findFirst()
                .orElse(null);

        // Automatically create refund request if payment exists
        if (payment != null
                && refundRepository.findByBooking_Id(booking.getId()).isEmpty()) {

            Refund refund = new Refund();

            refund.setBooking(booking);
            refund.setPayment(payment);
            refund.setUser(booking.getUser());
            refund.setReason(
                    "Automatic refund request due to event cancellation: "
                            + event.getTitle()
            );
            refund.setStatus(RefundStatus.REQUESTED);

            refundRepository.save(refund);
        }

        // Send cancellation notification
        notificationService.createNotification(
                booking.getUser().getId(),
                "Event Cancelled",
                "The event \"" + event.getTitle()
                        + "\" has been cancelled. "
                        + "Your booking reference is "
                        + booking.getBookingReference()
                        + ". An automatic refund request has been created "
                        + "if your payment was successful."
        );
    }
}

    @Transactional
public EventResponse cancelEventByAdmin(Long eventId) {

    Event event = eventRepository.findById(eventId)
            .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

    if (event.getStatus() == EventStatus.CANCELLED) {
        throw new DuplicateResourceException("Event is already cancelled");
    }

    if (event.getStatus() == EventStatus.COMPLETED) {
        throw new IllegalArgumentException("Completed events cannot be cancelled");
    }

    event.setStatus(EventStatus.CANCELLED);

Event cancelledEvent = eventRepository.save(event);

notifyConfirmedAttendees(cancelledEvent);

return toResponse(cancelledEvent);
}

    private void validateEventDates(
            LocalDateTime startDateTime,
            LocalDateTime endDateTime) {

        if (!startDateTime.isAfter(LocalDateTime.now())) {
            throw new IllegalArgumentException(
                    "Event start date must be in the future");
        }

        if (!endDateTime.isAfter(startDateTime)) {
            throw new IllegalArgumentException(
                    "Event end date must be after start date");
        }
    }

    private EventResponse toResponse(Event event) {

        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getCategory(),
                event.getVenue(),
                event.getCity(),
                event.getStartDateTime(),
                event.getEndDateTime(),
                event.getTotalCapacity(),
                event.getStatus(),
                event.getOrganizer().getId(),
                event.getOrganizer().getName(),
                event.getCreatedAt(),
                event.getUpdatedAt()
        );
    }

    public EventSearchResponse<EventResponse> searchPublishedEvents(
        String title,
        String city,
        String category,
        LocalDateTime startDate,
        int page,
        int size
) {

    if (page < 0) {
        throw new IllegalArgumentException(
                "Page number cannot be negative"
        );
    }

    if (size < 1 || size > 100) {
        throw new IllegalArgumentException(
                "Page size must be between 1 and 100"
        );
    }

    String normalizedTitle = (title == null || title.isBlank())
        ? null
        : title.trim();

    String normalizedCity = (city == null || city.isBlank())
            ? null
            : city.trim();

    String normalizedCategory =
            (category == null || category.isBlank())
                    ? null
                    : category.trim();

    Pageable pageable = PageRequest.of(page, size);

    Page<Event> eventPage = eventRepository.searchPublishedEvents(
        EventStatus.PUBLISHED,
        normalizedTitle,
        normalizedCity,
        normalizedCategory,
        startDate,
        pageable
);

    return new EventSearchResponse<>(
            eventPage.getContent().stream()
                    .map(this::toResponse)
                    .toList(),
            eventPage.getNumber(),
            eventPage.getSize(),
            eventPage.getTotalElements(),
            eventPage.getTotalPages(),
            eventPage.isFirst(),
            eventPage.isLast()
    );
}

public List<AttendeeResponse> getEventAttendees(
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

    List<Booking> bookings = bookingRepository.findByEvent_Id(event.getId());

    return bookings.stream()
            .map(booking -> new AttendeeResponse(
                    booking.getId(),
                    booking.getBookingReference(),
                    booking.getUser().getName(),
                    booking.getUser().getEmail(),
                    booking.getTicketType().getName(),
                    booking.getQuantity(),
                    booking.getStatus(),
                    booking.getCreatedAt()
            ))
            .toList();
}

}