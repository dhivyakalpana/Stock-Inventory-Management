
package com.stockinventory.warehouse.controller;

import com.stockinventory.warehouse.dto.request.WarehouseRequest;
import com.stockinventory.warehouse.dto.request.WarehouseUpdateRequest;
import com.stockinventory.warehouse.dto.response.WarehouseResponse;
import com.stockinventory.warehouse.entity.WarehouseStatus;
import com.stockinventory.warehouse.service.WarehouseService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/warehouses")
public class WarehouseController {

    private final WarehouseService warehouseService;

    public WarehouseController(WarehouseService warehouseService) {
        this.warehouseService = warehouseService;
    }

    // Create warehouse
    @PostMapping
    public ResponseEntity<WarehouseResponse> createWarehouse(
            @Valid @RequestBody WarehouseRequest request) {

        WarehouseResponse response =
                warehouseService.createWarehouse(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all warehouses
    @GetMapping
    public ResponseEntity<List<WarehouseResponse>> getAllWarehouses() {

        return ResponseEntity.ok(
                warehouseService.getAllWarehouses()
        );
    }

    // Get warehouse by ID
    @GetMapping("/{id}")
    public ResponseEntity<WarehouseResponse> getWarehouseById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                warehouseService.getWarehouseById(id)
        );
    }

    // Get warehouse by code
    @GetMapping("/code/{warehouseCode}")
    public ResponseEntity<WarehouseResponse> getWarehouseByCode(
            @PathVariable String warehouseCode) {

        return ResponseEntity.ok(
                warehouseService.getWarehouseByCode(warehouseCode)
        );
    }

    // Search warehouses by location
    @GetMapping("/location")
    public ResponseEntity<List<WarehouseResponse>> getWarehousesByLocation(
            @RequestParam String location) {

        return ResponseEntity.ok(
                warehouseService.getWarehousesByLocation(location)
        );
    }

    // Get warehouses by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<WarehouseResponse>> getWarehousesByStatus(
            @PathVariable WarehouseStatus status) {

        return ResponseEntity.ok(
                warehouseService.getWarehousesByStatus(status)
        );
    }

    // Search warehouses by name
    @GetMapping("/search")
    public ResponseEntity<List<WarehouseResponse>> searchWarehouses(
            @RequestParam String name) {

        return ResponseEntity.ok(
                warehouseService.searchWarehouses(name)
        );
    }

    // Update warehouse
    @PutMapping("/{id}")
    public ResponseEntity<WarehouseResponse> updateWarehouse(
            @PathVariable Long id,
            @Valid @RequestBody WarehouseUpdateRequest request) {

        return ResponseEntity.ok(
                warehouseService.updateWarehouse(id, request)
        );
    }

    // Update warehouse status
    @PatchMapping("/{id}/status")
    public ResponseEntity<WarehouseResponse> updateWarehouseStatus(
            @PathVariable Long id,
            @RequestParam WarehouseStatus status) {

        return ResponseEntity.ok(
                warehouseService.updateWarehouseStatus(id, status)
        );
    }

    // Delete warehouse
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWarehouse(
            @PathVariable Long id) {

        warehouseService.deleteWarehouse(id);

        return ResponseEntity.noContent().build();
    }
}
