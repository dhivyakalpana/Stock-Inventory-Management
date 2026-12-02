
package com.stockinventory.notification.dto.response;

import com.stockinventory.notification.enums.NotificationChannel;
import com.stockinventory.notification.enums.NotificationStatus;
import com.stockinventory.notification.enums.NotificationType;

import java.time.LocalDateTime;

public record NotificationResponse(

        Long id,

        Long recipientUserId,

        String recipientEmail,

        NotificationType type,

        NotificationChannel channel,

        String title,

        String message,

        NotificationStatus status,

        LocalDateTime createdAt,

        LocalDateTime readAt
) {
}
