
package com.stockinventory.reporting.dto.client;

import java.time.LocalDateTime;

public record InventoryServiceResponse(
        Long id,
        Long productId,
        Long warehouseId,
        Integer quantityAvailable,
        Integer quantityReserved,
        Integer reorderLevel,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
