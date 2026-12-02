
package com.stockinventory.warehouse.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record WarehouseRequest(

        @NotBlank(message = "Warehouse name is required")
        @Size(max = 150, message = "Warehouse name cannot exceed 150 characters")
        String warehouseName,

        @NotBlank(message = "Warehouse code is required")
        @Size(max = 50, message = "Warehouse code cannot exceed 50 characters")
        String warehouseCode,

        @NotBlank(message = "Location is required")
        @Size(max = 150, message = "Location cannot exceed 150 characters")
        String location,

        @Size(max = 500, message = "Address cannot exceed 500 characters")
        String address,

        @Size(max = 100, message = "Contact person cannot exceed 100 characters")
        String contactPerson,

        @Pattern(
                regexp = "^[0-9+()\\-\\s]{7,20}$",
                message = "Contact number must contain 7 to 20 valid characters"
        )
        String contactNumber
) {
}
