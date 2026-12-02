package com.stockinventory.supplier.entity;

import com.stockinventory.supplier.dto.request.SupplierRequest;
import com.stockinventory.supplier.dto.request.SupplierUpdateRequest;
import com.stockinventory.supplier.dto.response.SupplierResponse;
import com.stockinventory.supplier.enums.SupplierStatus;
import com.stockinventory.supplier.service.SupplierService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {

 private final SupplierService supplierService;

 public SupplierController(SupplierService supplierService) {
  this.supplierService = supplierService;
 }

 @PostMapping
 public ResponseEntity<SupplierResponse> createSupplier(
         @Valid @RequestBody SupplierRequest request) {

  return ResponseEntity.status(HttpStatus.CREATED)
          .body(supplierService.createSupplier(request));
 }

 @GetMapping
 public ResponseEntity<List<SupplierResponse>> getAllSuppliers() {
  return ResponseEntity.ok(supplierService.getAllSuppliers());
 }

 @GetMapping("/{id}")
 public ResponseEntity<SupplierResponse> getSupplierById(
         @PathVariable Long id) {

  return ResponseEntity.ok(supplierService.getSupplierById(id));
 }

 @GetMapping("/code/{supplierCode}")
 public ResponseEntity<SupplierResponse> getSupplierByCode(
         @PathVariable String supplierCode) {

  return ResponseEntity.ok(
          supplierService.getSupplierByCode(supplierCode)
  );
 }

 @GetMapping("/status/{status}")
 public ResponseEntity<List<SupplierResponse>> getSuppliersByStatus(
         @PathVariable SupplierStatus status) {

  return ResponseEntity.ok(
          supplierService.getSuppliersByStatus(status)
  );
 }

 @GetMapping("/city/{city}")
 public ResponseEntity<List<SupplierResponse>> getSuppliersByCity(
         @PathVariable String city) {

  return ResponseEntity.ok(
          supplierService.getSuppliersByCity(city)
  );
 }

 @GetMapping("/search")
 public ResponseEntity<List<SupplierResponse>> searchSuppliers(
         @RequestParam String keyword) {

  return ResponseEntity.ok(
          supplierService.searchSuppliers(keyword)
  );
 }

 @PutMapping("/{id}")
 public ResponseEntity<SupplierResponse> updateSupplier(
         @PathVariable Long id,
         @Valid @RequestBody SupplierUpdateRequest request) {

  return ResponseEntity.ok(
          supplierService.updateSupplier(id, request)
  );
 }

 @PatchMapping("/{id}/status")
 public ResponseEntity<SupplierResponse> updateSupplierStatus(
         @PathVariable Long id,
         @RequestParam SupplierStatus status) {

  return ResponseEntity.ok(
          supplierService.updateSupplierStatus(id, status)
  );
 }

 @DeleteMapping("/{id}")
 public ResponseEntity<Void> deleteSupplier(@PathVariable Long id) {

  supplierService.deleteSupplier(id);

  return ResponseEntity.noContent().build();
 }
}
