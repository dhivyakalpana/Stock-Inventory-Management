package com.stockinventory.warehouse.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record WarehouseUpdateRequest(

        @NotBlank(message = "Warehouse name is required")
        @Size(max = 150)
        String warehouseName,

        @NotBlank(message = "Location is required")
        @Size(max = 150)
        String location,

        @Size(max = 500)
        String address,

        @Size(max = 100)
        String contactPerson,

        @Pattern(
                regexp = "^[0-9+()\\-\\s]{7,20}$",
                message = "Contact number must contain 7 to 20 valid characters"
        )
        String contactNumber
) {
}
