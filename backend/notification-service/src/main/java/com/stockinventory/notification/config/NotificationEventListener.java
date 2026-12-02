
package com.stockinventory.notification.config;

import com.stockinventory.notification.dto.request.NotificationEventRequest;
import com.stockinventory.notification.dto.request.NotificationRequest;
import com.stockinventory.notification.enums.NotificationChannel;
import com.stockinventory.notification.service.NotificationService;

import lombok.RequiredArgsConstructor;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class NotificationEventListener {

    private final NotificationService notificationService;


    @KafkaListener(
            topics = "stock-notification-events",
            groupId = "notification-service-group",
            containerFactory = "notificationKafkaListenerFactory"
    )
    public void consumeNotificationEvent(
            NotificationEventRequest event) {

        NotificationRequest request = new NotificationRequest(
                event.recipientUserId(),
                event.recipientEmail(),
                event.type(),
                NotificationChannel.IN_APP,
                event.title(),
                event.message()
        );

        notificationService.createNotification(request);
    }
}
