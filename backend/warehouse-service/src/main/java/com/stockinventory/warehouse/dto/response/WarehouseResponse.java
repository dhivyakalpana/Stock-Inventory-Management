
package com.stockinventory.warehouse.dto.response;

import com.stockinventory.warehouse.entity.WarehouseStatus;

import java.time.LocalDateTime;

public record WarehouseResponse(
        Long id,
        String warehouseName,
        String warehouseCode,
        String location,
        String address,
        String contactPerson,
        String contactNumber,
        WarehouseStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
