package com.eventsphere.waitlist.service;

import com.eventsphere.event.entity.EventStatus;
import com.eventsphere.ticket.entity.TicketType;
import com.eventsphere.ticket.repository.TicketTypeRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import com.eventsphere.waitlist.dto.WaitlistRequest;
import com.eventsphere.waitlist.dto.WaitlistResponse;
import com.eventsphere.waitlist.entity.WaitlistEntry;
import com.eventsphere.waitlist.entity.WaitlistStatus;
import com.eventsphere.waitlist.repository.WaitlistRepository;
import com.eventsphere.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;


@Service
public class WaitlistService {

    private final WaitlistRepository waitlistRepository;
    private final TicketTypeRepository ticketTypeRepository;
    private final UserRepository userRepository;

    public WaitlistService(
            WaitlistRepository waitlistRepository,
            TicketTypeRepository ticketTypeRepository,
            UserRepository userRepository
    ) {
        this.waitlistRepository = waitlistRepository;
        this.ticketTypeRepository = ticketTypeRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public WaitlistResponse joinWaitlist(
            WaitlistRequest request,
            String userEmail
    ) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found"
                ));

        TicketType ticketType = ticketTypeRepository.findById(
                request.ticketTypeId()
        ).orElseThrow(() -> new ResourceNotFoundException(
                "Ticket type not found"
        ));

        if (!ticketType.getActive()) {
            throw new IllegalStateException(
                    "This ticket type is inactive"
            );
        }

        if (ticketType.getEvent().getStatus() != EventStatus.PUBLISHED) {
            throw new IllegalStateException(
                    "Waitlist is available only for published events"
            );
        }

        if (ticketType.getQuantity() - ticketType.getSoldCount() > 0) {
            throw new IllegalStateException(
                    "Tickets are currently available. Please book directly."
            );
        }

        var existingEntry = waitlistRepository
        .findByUser_EmailAndTicketType_Id(
                userEmail,
                ticketType.getId()
        );

if (existingEntry.isPresent()) {

    WaitlistEntry existing = existingEntry.get();

    if (existing.getStatus() == WaitlistStatus.WAITING) {
        throw new IllegalStateException(
                "You are already on the waitlist for this ticket type"
        );
    }

    if (existing.getStatus() == WaitlistStatus.OFFERED) {
        throw new IllegalStateException(
                "You already have an active waitlist offer for this ticket type"
        );
    }

    if (existing.getStatus() == WaitlistStatus.CANCELLED) {

        existing.setStatus(WaitlistStatus.WAITING);

        WaitlistEntry rejoined = waitlistRepository.save(existing);

        return toResponse(rejoined);
    }

    if (existing.getStatus() == WaitlistStatus.COMPLETED) {
        throw new IllegalStateException(
                "You have already completed a waitlist booking for this ticket type"
        );
    }
}

        WaitlistEntry entry = new WaitlistEntry();

        entry.setUser(user);
        entry.setTicketType(ticketType);
        entry.setStatus(WaitlistStatus.WAITING);

        WaitlistEntry savedEntry = waitlistRepository.save(entry);

        return toResponse(savedEntry);
        
    }

    public List<WaitlistResponse> getMyWaitlist(String userEmail) {

        return waitlistRepository.findByUser_EmailOrderByCreatedAtAsc(
                userEmail
        ).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void leaveWaitlist(
            Long waitlistId,
            String userEmail
    ) {

        WaitlistEntry entry = waitlistRepository.findById(waitlistId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Waitlist entry not found"
                ));

        if (!entry.getUser().getEmail().equals(userEmail)) {
            throw new IllegalStateException(
                    "You cannot remove another user's waitlist entry"
            );
        }

        if (entry.getStatus() != WaitlistStatus.WAITING) {
            throw new IllegalStateException(
                    "Only waiting entries can be cancelled"
            );
        }

        entry.setStatus(WaitlistStatus.CANCELLED);

        waitlistRepository.save(entry);
    }

    @Transactional
public List<WaitlistEntry> getWaitingEntriesForProcessing(
        Long ticketTypeId
) {
    return waitlistRepository.findWaitingEntriesWithLock(
            ticketTypeId,
            WaitlistStatus.WAITING
    );
}

@Transactional
public WaitlistEntry saveEntry(WaitlistEntry entry) {
    return waitlistRepository.save(entry);
}

    private WaitlistResponse toResponse(WaitlistEntry entry) {

        TicketType ticketType = entry.getTicketType();

        return new WaitlistResponse(
                entry.getId(),
                ticketType.getId(),
                ticketType.getName(),
                ticketType.getEvent().getId(),
                ticketType.getEvent().getTitle(),
                entry.getStatus(),
                entry.getCreatedAt()
        );
    }

    @Transactional
public void markOfferCompleted(Long bookingId) {
    waitlistRepository.findByBooking_Id(bookingId)
            .ifPresent(entry -> {
                entry.setStatus(WaitlistStatus.COMPLETED);
                waitlistRepository.save(entry);
            });
}

@Transactional
public List<WaitlistEntry> getExpiredOffers(LocalDateTime now) {
    return waitlistRepository.findByStatusAndOfferExpiresAtBefore(
            WaitlistStatus.OFFERED,
            now
    );
}

}