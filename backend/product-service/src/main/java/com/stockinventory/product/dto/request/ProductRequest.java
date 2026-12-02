
package com.stockinventory.product.dto.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record ProductRequest(

        @NotBlank(message = "Product name is required")
        @Size(max = 150)
        String name,

        @NotBlank(message = "SKU is required")
        @Size(max = 50)
        String sku,

        @Size(max = 1000)
        String description,

        @NotBlank(message = "Category is required")
        @Size(max = 100)
        String category,

        @NotNull(message = "Price is required")
        @DecimalMin(value = "0.01",
                message = "Price must be greater than zero")
        BigDecimal price,

        @NotBlank(message = "Unit is required")
        @Size(max = 30)
        String unit
) {
}
