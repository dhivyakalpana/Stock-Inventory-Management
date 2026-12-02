
package com.stockinventory.inventory.dto.response;

import java.time.LocalDateTime;

public record InventoryResponse(

        Long id,
        Long productId,
        Long warehouseId,
        Integer quantityAvailable,
        Integer quantityReserved,
        Integer reorderLevel,
        boolean lowStock,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {}
