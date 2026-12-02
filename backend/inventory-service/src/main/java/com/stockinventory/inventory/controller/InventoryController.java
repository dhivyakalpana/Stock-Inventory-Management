
package com.stockinventory.inventory.controller;

import com.stockinventory.inventory.dto.request.InventoryRequest;
import com.stockinventory.inventory.dto.request.StockAdjustmentRequest;
import com.stockinventory.inventory.dto.request.StockMovementRequest;
import com.stockinventory.inventory.dto.response.InventoryResponse;
import com.stockinventory.inventory.dto.response.StockMovementResponse;
import com.stockinventory.inventory.service.InventoryService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

 private final InventoryService inventoryService;

 public InventoryController(InventoryService inventoryService) {
  this.inventoryService = inventoryService;
 }

 // Create inventory
 @PostMapping
 public ResponseEntity<InventoryResponse> createInventory(
         @Valid @RequestBody InventoryRequest request) {

  InventoryResponse response =
          inventoryService.createInventory(request);

  return ResponseEntity.status(HttpStatus.CREATED).body(response);
 }

 // Get all inventory records
 @GetMapping
 public ResponseEntity<List<InventoryResponse>> getAllInventory() {

  return ResponseEntity.ok(inventoryService.getAllInventory());
 }

 // Get inventory by ID
 @GetMapping("/{id}")
 public ResponseEntity<InventoryResponse> getInventoryById(
         @PathVariable Long id) {

  return ResponseEntity.ok(
          inventoryService.getInventoryById(id));
 }

 // Get inventory by product ID
 @GetMapping("/product/{productId}")
 public ResponseEntity<List<InventoryResponse>> getInventoryByProductId(
         @PathVariable Long productId) {

  return ResponseEntity.ok(
          inventoryService.getInventoryByProductId(productId));
 }

 // Update inventory details
 @PutMapping("/{id}")
 public ResponseEntity<InventoryResponse> updateInventory(
         @PathVariable Long id,
         @Valid @RequestBody InventoryRequest request) {

  return ResponseEntity.ok(
          inventoryService.updateInventory(id, request));
 }

 // Delete inventory
 @DeleteMapping("/{id}")
 public ResponseEntity<Void> deleteInventory(
         @PathVariable Long id) {

  inventoryService.deleteInventory(id);

  return ResponseEntity.noContent().build();
 }

 // Process stock IN, OUT, or ADJUSTMENT movement
 @PostMapping("/movement")
 public ResponseEntity<InventoryResponse> processStockMovement(
         @Valid @RequestBody StockMovementRequest request) {

  return ResponseEntity.ok(
          inventoryService.processStockMovement(request));
 }

 // Adjust stock quantity
 @PostMapping("/adjust")
 public ResponseEntity<InventoryResponse> adjustStock(
         @Valid @RequestBody StockAdjustmentRequest request) {

  return ResponseEntity.ok(
          inventoryService.adjustStock(request));
 }

 // Get stock movement history
 @GetMapping("/{inventoryId}/movements")
 public ResponseEntity<List<StockMovementResponse>> getStockMovements(
         @PathVariable Long inventoryId) {

  return ResponseEntity.ok(
          inventoryService.getStockMovements(inventoryId));
 }
}
