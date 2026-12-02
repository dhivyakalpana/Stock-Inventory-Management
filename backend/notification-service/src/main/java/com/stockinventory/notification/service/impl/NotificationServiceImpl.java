
package com.stockinventory.notification.service.impl;

import com.stockinventory.notification.dto.request.NotificationRequest;
import com.stockinventory.notification.dto.response.NotificationResponse;
import com.stockinventory.notification.entity.Notification;
import com.stockinventory.notification.enums.NotificationStatus;
import com.stockinventory.notification.exception.NotificationNotFoundException;
import com.stockinventory.notification.repository.NotificationRepository;
import com.stockinventory.notification.service.NotificationService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationServiceImpl(
            NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Override
    public NotificationResponse createNotification(NotificationRequest request) {

        Notification notification = new Notification();

        notification.setRecipientUserId(request.recipientUserId());
        notification.setRecipientEmail(request.recipientEmail());
        notification.setType(request.type());
        notification.setChannel(request.channel());
        notification.setTitle(request.title());
        notification.setMessage(request.message());
        notification.setStatus(NotificationStatus.UNREAD);

        Notification savedNotification =
                notificationRepository.save(notification);

        return mapToResponse(savedNotification);
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> getAllNotifications(Long userId) {

        return notificationRepository
                .findByRecipientUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> getNotificationsByStatus(
            Long userId,
            NotificationStatus status) {

        return notificationRepository
                .findByRecipientUserIdAndStatusOrderByCreatedAtDesc(
                        userId, status)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public NotificationResponse getNotificationById(
            Long id, Long userId) {

        Notification notification = getOwnedNotification(id, userId);

        return mapToResponse(notification);
    }

    @Override
    public NotificationResponse markAsRead(Long id, Long userId) {

        Notification notification = getOwnedNotification(id, userId);

        notification.setStatus(NotificationStatus.READ);
        notification.setReadAt(LocalDateTime.now());

        Notification updatedNotification =
                notificationRepository.save(notification);

        return mapToResponse(updatedNotification);
    }

    @Override
    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {

        return notificationRepository.countByRecipientUserIdAndStatus(
                userId,
                NotificationStatus.UNREAD
        );
    }

    @Override
    public void deleteNotification(Long id, Long userId) {

        Notification notification = getOwnedNotification(id, userId);

        notificationRepository.delete(notification);
    }

    private Notification getOwnedNotification(Long id, Long userId) {

        return notificationRepository
                .findById(id)
                .filter(notification ->
                        notification.getRecipientUserId().equals(userId))
                .orElseThrow(() ->
                        new NotificationNotFoundException(
                                "Notification not found with ID: " + id));
    }

    private NotificationResponse mapToResponse(Notification notification) {

        return new NotificationResponse(
                notification.getId(),
                notification.getRecipientUserId(),
                notification.getRecipientEmail(),
                notification.getType(),
                notification.getChannel(),
                notification.getTitle(),
                notification.getMessage(),
                notification.getStatus(),
                notification.getCreatedAt(),
                notification.getReadAt()
        );
    }
}