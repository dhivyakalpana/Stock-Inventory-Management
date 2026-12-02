
package com.stockinventory.notification.dto.request;

import com.stockinventory.notification.enums.NotificationType;

public record NotificationEventRequest(

        Long recipientUserId,

        String recipientEmail,

        NotificationType type,

        String title,

        String message,

        String sourceService,

        String referenceId
) {
}
