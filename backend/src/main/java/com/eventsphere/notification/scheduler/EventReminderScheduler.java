package com.eventsphere.notification.scheduler;

import com.eventsphere.booking.entity.Booking;
import com.eventsphere.booking.entity.BookingStatus;
import com.eventsphere.booking.repository.BookingRepository;
import com.eventsphere.notification.repository.NotificationRepository;
import com.eventsphere.notification.service.NotificationService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class EventReminderScheduler {

    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;
    private final NotificationRepository notificationRepository;

    public EventReminderScheduler(
            BookingRepository bookingRepository,
            NotificationService notificationService,
            NotificationRepository notificationRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.notificationService = notificationService;
        this.notificationRepository = notificationRepository;
    }

    @Scheduled(fixedRate = 60000)
@Transactional
public void sendEventReminders() {

        LocalDateTime now = LocalDateTime.now();

LocalDateTime start = now.plusHours(24);
LocalDateTime end = start.plusMinutes(1);

        List<Booking> bookings =
                bookingRepository.findConfirmedBookingsForEventReminders(
                        BookingStatus.CONFIRMED,
                        start,
                        end
                );

        for (Booking booking : bookings) {

            Long userId = booking.getUser().getId();
            Long eventId = booking.getEvent().getId();

            String title = "Upcoming Event Reminder";

            String message = "Reminder: Your event '"
                    + booking.getEvent().getTitle()
                    + "' (Event ID: "
                    + eventId
                    + ") starts in approximately 24 hours at "
                    + booking.getEvent().getStartDateTime()
                    + ".";

            boolean alreadySent =
                    notificationRepository.existsByUser_IdAndTitleAndMessage(
                            userId,
                            title,
                            message
                    );

            if (!alreadySent) {

                notificationService.createNotification(
                        userId,
                        title,
                        message
                );

                System.out.println(
                        ">>> EVENT REMINDER SENT FOR BOOKING ID: "
                                + booking.getId()
                );
            }
        }
    }
}