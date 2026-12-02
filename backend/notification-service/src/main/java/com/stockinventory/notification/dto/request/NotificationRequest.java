
package com.stockinventory.notification.dto.request;

import com.stockinventory.notification.enums.NotificationChannel;
import com.stockinventory.notification.enums.NotificationType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record NotificationRequest(

        @NotNull(message = "Recipient user ID is required")
        @Positive(message = "Recipient user ID must be positive")
        Long recipientUserId,

        @Email(message = "Invalid recipient email")
        String recipientEmail,

        @NotNull(message = "Notification type is required")
        NotificationType type,

        @NotNull(message = "Notification channel is required")
        NotificationChannel channel,

        @NotBlank(message = "Title is required")
        @Size(max = 200, message = "Title cannot exceed 200 characters")
        String title,

        @NotBlank(message = "Message is required")
        @Size(max = 1000, message = "Message cannot exceed 1000 characters")
        String message
) {
}
