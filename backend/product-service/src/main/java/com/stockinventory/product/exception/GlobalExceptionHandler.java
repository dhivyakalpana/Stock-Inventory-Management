
package com.stockinventory.product.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

 @ExceptionHandler(ProductNotFoundException.class)
 public ResponseEntity<Map<String, Object>> handleProductNotFound(
         ProductNotFoundException exception) {

  return buildResponse(
          HttpStatus.NOT_FOUND,
          exception.getMessage()
  );
 }

 @ExceptionHandler(ProductAlreadyExistsException.class)
 public ResponseEntity<Map<String, Object>> handleProductAlreadyExists(
         ProductAlreadyExistsException exception) {

  return buildResponse(
          HttpStatus.CONFLICT,
          exception.getMessage()
  );
 }

 @ExceptionHandler(MethodArgumentNotValidException.class)
 public ResponseEntity<Map<String, Object>> handleValidationErrors(
         MethodArgumentNotValidException exception) {

  Map<String, String> errors = new HashMap<>();

  exception.getBindingResult()
          .getFieldErrors()
          .forEach(error ->
                  errors.put(error.getField(), error.getDefaultMessage())
          );

  Map<String, Object> response = new HashMap<>();
  response.put("timestamp", LocalDateTime.now());
  response.put("status", HttpStatus.BAD_REQUEST.value());
  response.put("error", "Validation Failed");
  response.put("messages", errors);

  return ResponseEntity.badRequest().body(response);
 }

 @ExceptionHandler(DataIntegrityViolationException.class)
 public ResponseEntity<Map<String, Object>> handleDatabaseConstraint(
         DataIntegrityViolationException exception) {

  return buildResponse(
          HttpStatus.CONFLICT,
          "A database constraint was violated. Check whether the SKU already exists."
  );
 }

 @ExceptionHandler(Exception.class)
 public ResponseEntity<Map<String, Object>> handleGeneralException(
         Exception exception) {

  return buildResponse(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "An unexpected error occurred."
  );
 }

 private ResponseEntity<Map<String, Object>> buildResponse(
         HttpStatus status,
         String message) {

  Map<String, Object> response = new HashMap<>();

  response.put("timestamp", LocalDateTime.now());
  response.put("status", status.value());
  response.put("error", status.getReasonPhrase());
  response.put("message", message);

  return ResponseEntity.status(status).body(response);
 }
}
