
package com.stockinventory.reporting.dto.response;

public record LowStockReportResponse(

        Long productId,

        String productName,

        String sku,

        Long warehouseId,

        String warehouseName,

        Integer quantityAvailable,

        Integer reorderLevel

) {
}
