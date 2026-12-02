
package com.stockinventory.inventory.dto.request;

import com.stockinventory.inventory.enums.MovementType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record StockMovementRequest(

        @NotNull(message = "Inventory ID is required")
        @Min(value = 1, message = "Inventory ID must be positive")
        Long inventoryId,

        @NotNull(message = "Movement type is required")
        MovementType movementType,

        @NotNull(message = "Quantity is required")
        @Min(value = 1, message = "Quantity must be greater than zero")
        Integer quantity,

        @Size(max = 100, message = "Reference number cannot exceed 100 characters")
        String referenceNumber,

        @Size(max = 500, message = "Remarks cannot exceed 500 characters")
        String remarks

) {}
