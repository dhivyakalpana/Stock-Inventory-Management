
package com.stockinventory.product.dto.response;

import com.stockinventory.product.enums.ProductStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(

        Long id,

        String name,

        String sku,

        String description,

        String category,

        BigDecimal price,

        String unit,

        ProductStatus status,

        LocalDateTime createdAt,

        LocalDateTime updatedAt
) {
}
