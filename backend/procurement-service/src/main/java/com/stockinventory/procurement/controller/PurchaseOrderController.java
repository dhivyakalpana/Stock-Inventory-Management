package com.stockinventory.procurement.controller;

import com.stockinventory.procurement.dto.request.PurchaseOrderRequest;
import com.stockinventory.procurement.dto.request.PurchaseOrderStatusRequest;
import com.stockinventory.procurement.dto.request.PurchaseOrderUpdateRequest;
import com.stockinventory.procurement.dto.request.ReceivePurchaseOrderRequest;
import com.stockinventory.procurement.dto.response.PurchaseOrderResponse;
import com.stockinventory.procurement.enums.PurchaseOrderStatus;
import com.stockinventory.procurement.service.PurchaseOrderService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/procurement/purchase-orders")
public class PurchaseOrderController {

    private final PurchaseOrderService purchaseOrderService;

    public PurchaseOrderController(PurchaseOrderService purchaseOrderService) {
        this.purchaseOrderService = purchaseOrderService;
    }

    @PostMapping
    public ResponseEntity<PurchaseOrderResponse> createPurchaseOrder(
            @Valid @RequestBody PurchaseOrderRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(purchaseOrderService.createPurchaseOrder(request));
    }

    @GetMapping
    public ResponseEntity<List<PurchaseOrderResponse>> getAllPurchaseOrders() {
        return ResponseEntity.ok(purchaseOrderService.getAllPurchaseOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PurchaseOrderResponse> getPurchaseOrderById(
            @PathVariable Long id) {

        return ResponseEntity.ok(purchaseOrderService.getPurchaseOrderById(id));
    }

    @GetMapping("/number/{purchaseOrderNumber}")
    public ResponseEntity<PurchaseOrderResponse> getPurchaseOrderByNumber(
            @PathVariable String purchaseOrderNumber) {

        return ResponseEntity.ok(
                purchaseOrderService.getPurchaseOrderByNumber(purchaseOrderNumber));
    }

    @GetMapping("/supplier/{supplierId}")
    public ResponseEntity<List<PurchaseOrderResponse>> getPurchaseOrdersBySupplier(
            @PathVariable Long supplierId) {

        return ResponseEntity.ok(
                purchaseOrderService.getPurchaseOrdersBySupplier(supplierId));
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<List<PurchaseOrderResponse>> getPurchaseOrdersByWarehouse(
            @PathVariable Long warehouseId) {

        return ResponseEntity.ok(
                purchaseOrderService.getPurchaseOrdersByWarehouse(warehouseId));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<PurchaseOrderResponse>> getPurchaseOrdersByStatus(
            @PathVariable PurchaseOrderStatus status) {

        return ResponseEntity.ok(
                purchaseOrderService.getPurchaseOrdersByStatus(status.name()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PurchaseOrderResponse> updatePurchaseOrder(
            @PathVariable Long id,
            @Valid @RequestBody PurchaseOrderUpdateRequest request) {

        return ResponseEntity.ok(
                purchaseOrderService.updatePurchaseOrder(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<PurchaseOrderResponse> updatePurchaseOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody PurchaseOrderStatusRequest request) {

        return ResponseEntity.ok(
                purchaseOrderService.updatePurchaseOrderStatus(id, request));
    }

    @PostMapping("/{id}/receive")
    public ResponseEntity<PurchaseOrderResponse> receivePurchaseOrder(
            @PathVariable Long id,
            @Valid @RequestBody ReceivePurchaseOrderRequest request) {

        return ResponseEntity.ok(
                purchaseOrderService.receivePurchaseOrder(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePurchaseOrder(@PathVariable Long id) {

        purchaseOrderService.deletePurchaseOrder(id);
        return ResponseEntity.noContent().build();
    }
}