
package com.stockinventory.reporting.dto.client;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProcurementServiceResponse(

        Long id,

        Long supplierId,

        Long warehouseId,

        String purchaseOrderNumber,

        String status,

        BigDecimal totalAmount,

        LocalDateTime orderDate,

        LocalDateTime expectedDeliveryDate,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
