package com.stockinventory.reporting.dto.response;

public record InventoryReportResponse(

        Long inventoryId,

        Long productId,

        String productName,

        Long warehouseId,

        String warehouseName,

        Integer quantityAvailable,

        Integer quantityReserved,

        Integer reorderLevel

) {
}
