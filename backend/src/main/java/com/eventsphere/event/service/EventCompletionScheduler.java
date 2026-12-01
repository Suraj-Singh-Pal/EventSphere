package com.eventsphere.event.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class EventCompletionScheduler {

    private final EventCompletionService eventCompletionService;

    public EventCompletionScheduler(
            EventCompletionService eventCompletionService) {
        this.eventCompletionService = eventCompletionService;
    }

    @Scheduled(cron = "0 0 * * * *")
    public void automaticallyCompleteExpiredEvents() {

        int completedCount =
                eventCompletionService.completeExpiredEvents();

        if (completedCount > 0) {
            System.out.println(
                    completedCount + " expired events automatically completed."
            );
        }
    }
}