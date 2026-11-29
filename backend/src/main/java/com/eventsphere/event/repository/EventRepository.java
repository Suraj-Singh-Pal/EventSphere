package com.eventsphere.event.repository;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.entity.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByStatus(EventStatus status);

    Optional<Event> findByIdAndStatus(Long id, EventStatus status);

    List<Event> findByOrganizer_Id(Long organizerId);

    Optional<Event> findByIdAndOrganizer_Id(Long id, Long organizerId);

    long countByOrganizer_Id(Long organizerId);

long countByOrganizer_IdAndStatus(
        Long organizerId,
        EventStatus status
);
}