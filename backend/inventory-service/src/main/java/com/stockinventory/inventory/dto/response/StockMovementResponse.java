
package com.stockinventory.inventory.dto.response;

import com.stockinventory.inventory.enums.MovementType;
import java.time.LocalDateTime;

public record StockMovementResponse(

        Long id,
        Long inventoryId,
        MovementType movementType,
        Integer quantity,
        String referenceNumber,
        String remarks,
        LocalDateTime createdAt

) {}
