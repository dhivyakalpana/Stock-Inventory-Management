
package com.stockinventory.inventory.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record StockAdjustmentRequest(

        @NotNull(message = "Inventory ID is required")
        @Min(value = 1, message = "Inventory ID must be positive")
        Long inventoryId,

        @NotNull(message = "Quantity is required")
        Integer quantity,

        @NotBlank(message = "Remarks are required")
        @Size(max = 500, message = "Remarks cannot exceed 500 characters")
        String remarks

) {}
