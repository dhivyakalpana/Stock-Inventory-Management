
package com.stockinventory.notification.repository;

import com.stockinventory.notification.entity.Notification;
import com.stockinventory.notification.enums.NotificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    // Get all notifications belonging to a user
    List<Notification> findByRecipientUserIdOrderByCreatedAtDesc(
            Long recipientUserId
    );

    // Get notifications by user and status
    List<Notification> findByRecipientUserIdAndStatusOrderByCreatedAtDesc(
            Long recipientUserId,
            NotificationStatus status
    );

    // Count unread notifications for a user
    long countByRecipientUserIdAndStatus(
            Long recipientUserId,
            NotificationStatus status
    );

    // Get notifications by recipient email
    List<Notification> findByRecipientEmailOrderByCreatedAtDesc(
            String recipientEmail
    );

    // Check whether a notification belongs to a particular user
    boolean existsByIdAndRecipientUserId(
            Long id,
            Long recipientUserId
    );
}
