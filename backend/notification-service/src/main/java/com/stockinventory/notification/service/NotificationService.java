
package com.stockinventory.notification.service;

import com.stockinventory.notification.dto.request.NotificationRequest;
import com.stockinventory.notification.dto.response.NotificationResponse;
import com.stockinventory.notification.enums.NotificationStatus;

import java.util.List;

public interface NotificationService {

    NotificationResponse createNotification(NotificationRequest request);

    List<NotificationResponse> getAllNotifications(Long userId);

    List<NotificationResponse> getNotificationsByStatus(
            Long userId,
            NotificationStatus status
    );

    NotificationResponse getNotificationById(Long id, Long userId);

    NotificationResponse markAsRead(Long id, Long userId);

    long getUnreadCount(Long userId);

    void deleteNotification(Long id, Long userId);
}