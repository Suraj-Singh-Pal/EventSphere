
package com.eventsphere.checkin.repository;

import com.eventsphere.checkin.entity.DigitalTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.eventsphere.checkin.entity.CheckInStatus;
import java.util.List;
import java.util.Optional;

@Repository
public interface DigitalTicketRepository extends JpaRepository<DigitalTicket, Long> {

    Optional<DigitalTicket> findByTicketCode(String ticketCode);

    Optional<DigitalTicket> findByBooking_Id(Long bookingId);

    List<DigitalTicket> findByBooking_User_Email(String email);

    long countByBooking_Event_Organizer_IdAndCheckInStatus(
        Long organizerId,
        CheckInStatus checkInStatus
);

boolean existsByBooking_User_IdAndBooking_Event_IdAndCheckInStatus(
        Long userId,
        Long eventId,
        CheckInStatus checkInStatus
);

long countByBooking_Event_IdAndCheckInStatus(
        Long eventId,
        CheckInStatus checkInStatus
);

Long countByCheckInStatus(CheckInStatus checkInStatus);

}
