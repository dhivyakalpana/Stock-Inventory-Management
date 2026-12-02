package com.stockinventory.reporting.dto.client;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductServiceResponse(

        Long id,

        String name,

        String sku,

        String description,

        String category,

        BigDecimal price,

        String unit,

        String status,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
