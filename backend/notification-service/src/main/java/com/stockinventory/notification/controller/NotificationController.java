
package com.stockinventory.notification.controller;

import com.stockinventory.notification.dto.request.NotificationRequest;
import com.stockinventory.notification.dto.response.NotificationResponse;
import com.stockinventory.notification.enums.NotificationStatus;
import com.stockinventory.notification.service.NotificationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

 private final NotificationService notificationService;

 public NotificationController(NotificationService notificationService) {
  this.notificationService = notificationService;
 }

 // Create a notification
 @PostMapping
 public ResponseEntity<NotificationResponse> createNotification(
         @Valid @RequestBody NotificationRequest request) {

  NotificationResponse response =
          notificationService.createNotification(request);

  return ResponseEntity.status(HttpStatus.CREATED).body(response);
 }

 // Get all notifications for the authenticated user
 @GetMapping
 public ResponseEntity<List<NotificationResponse>> getAllNotifications(
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  return ResponseEntity.ok(
          notificationService.getAllNotifications(userId)
  );
 }

 // Get notifications by status
 @GetMapping("/status/{status}")
 public ResponseEntity<List<NotificationResponse>> getNotificationsByStatus(
         @PathVariable NotificationStatus status,
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  return ResponseEntity.ok(
          notificationService.getNotificationsByStatus(userId, status)
  );
 }

 // Get a notification by ID
 @GetMapping("/{id}")
 public ResponseEntity<NotificationResponse> getNotificationById(
         @PathVariable Long id,
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  return ResponseEntity.ok(
          notificationService.getNotificationById(id, userId)
  );
 }

 // Mark notification as read
 @PatchMapping("/{id}/read")
 public ResponseEntity<NotificationResponse> markAsRead(
         @PathVariable Long id,
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  return ResponseEntity.ok(
          notificationService.markAsRead(id, userId)
  );
 }

 // Get unread notification count
 @GetMapping("/unread-count")
 public ResponseEntity<Long> getUnreadCount(
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  return ResponseEntity.ok(
          notificationService.getUnreadCount(userId)
  );
 }

 // Delete a notification
 @DeleteMapping("/{id}")
 public ResponseEntity<Void> deleteNotification(
         @PathVariable Long id,
         Authentication authentication) {

  Long userId = extractUserId(authentication);

  notificationService.deleteNotification(id, userId);

  return ResponseEntity.noContent().build();
 }

 private Long extractUserId(Authentication authentication) {

  if (authentication == null ||
          authentication.getPrincipal() == null) {
   throw new IllegalStateException("User is not authenticated");
  }

  Object principal = authentication.getPrincipal();

  if (principal instanceof org.springframework.security.oauth2.jwt.Jwt jwt) {
   return jwt.getClaim("userId");
  }

  throw new IllegalStateException("Invalid authentication principal");
 }
}