
package com.eventsphere.notification.service;

import com.eventsphere.notification.dto.NotificationResponse;
import com.eventsphere.notification.entity.Notification;
import com.eventsphere.notification.repository.NotificationRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository
    ) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> getMyNotifications(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return notificationRepository
                .findByUser_IdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return notificationRepository
                .countByUser_IdAndReadFalse(user.getId());
    }

    @Transactional
    public NotificationResponse markAsRead(
            String email, Long notificationId
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        Notification notification = notificationRepository
                .findByIdAndUser_Id(notificationId, user.getId())
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Notification not found"));

        notification.markAsRead();

        return toResponse(notification);
    }

    @Transactional
    public void markAllAsRead(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        List<Notification> notifications = notificationRepository
                .findByUser_IdOrderByCreatedAtDesc(user.getId());

        notifications.forEach(Notification::markAsRead);
    }

    @Transactional
public void createNotification(Long userId, String title, String message) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new UsernameNotFoundException("User not found"));

    Notification notification = new Notification(
            user,
            title,
            message
    );

    notificationRepository.save(notification);
}

    private NotificationResponse toResponse(
            Notification notification
    ) {
        return new NotificationResponse(
                notification.getId(),
                notification.getTitle(),
                notification.getMessage(),
                notification.isRead(),
                notification.getCreatedAt()
        );
    }
}
