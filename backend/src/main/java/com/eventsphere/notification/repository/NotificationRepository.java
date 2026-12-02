
package com.eventsphere.notification.repository;

import com.eventsphere.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByUser_IdOrderByCreatedAtDesc(Long userId);

    Optional<Notification> findByIdAndUser_Id(
            Long notificationId, Long userId);

    long countByUser_IdAndReadFalse(Long userId);

    boolean existsByUser_IdAndTitleAndMessage(
        Long userId,
        String title,
        String message
);
}
