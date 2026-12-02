
package com.stockinventory.inventory.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

 @ExceptionHandler(InventoryNotFoundException.class)
 public ResponseEntity<Map<String, Object>> handleInventoryNotFound(
         InventoryNotFoundException exception) {

  return buildResponse(
          HttpStatus.NOT_FOUND,
          exception.getMessage()
  );
 }

 @ExceptionHandler(InsufficientStockException.class)
 public ResponseEntity<Map<String, Object>> handleInsufficientStock(
         InsufficientStockException exception) {

  return buildResponse(
          HttpStatus.CONFLICT,
          exception.getMessage()
  );
 }

 @ExceptionHandler(MethodArgumentNotValidException.class)
 public ResponseEntity<Map<String, Object>> handleValidationErrors(
         MethodArgumentNotValidException exception) {

  String errors = exception.getBindingResult()
          .getFieldErrors()
          .stream()
          .map(error -> error.getField() + ": " + error.getDefaultMessage())
          .collect(Collectors.joining(", "));

  return buildResponse(HttpStatus.BAD_REQUEST, errors);
 }

 @ExceptionHandler(IllegalArgumentException.class)
 public ResponseEntity<Map<String, Object>> handleIllegalArgument(
         IllegalArgumentException exception) {

  return buildResponse(
          HttpStatus.BAD_REQUEST,
          exception.getMessage()
  );
 }

 @ExceptionHandler(Exception.class)
 public ResponseEntity<Map<String, Object>> handleGeneralException(
         Exception exception) {

  return buildResponse(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "An unexpected error occurred"
  );
 }

 private ResponseEntity<Map<String, Object>> buildResponse(
         HttpStatus status,
         String message) {

  Map<String, Object> response = new LinkedHashMap<>();

  response.put("timestamp", LocalDateTime.now());
  response.put("status", status.value());
  response.put("error", status.getReasonPhrase());
  response.put("message", message);

  return ResponseEntity.status(status).body(response);
 }
}
