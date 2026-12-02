
package com.stockinventory.reporting.dto.client;

import java.time.LocalDateTime;

public record WarehouseServiceResponse(

        Long id,

        String warehouseName,

        String warehouseCode,

        String location,

        String address,

        String status,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
