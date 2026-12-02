package com.stockinventory.reporting.dto.response;

import java.math.BigDecimal;

public record ProductReportResponse(

        Long productId,

        String productName,

        String sku,

        String category,

        BigDecimal price,

        String status

) {
}
