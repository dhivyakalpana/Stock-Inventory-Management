
package com.stockinventory.reporting.dto.client;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OrderServiceResponse(

        Long id,

        String orderNumber,

        Long customerId,

        Long warehouseId,

        String status,

        BigDecimal totalAmount,

        LocalDateTime orderDate,

        LocalDateTime expectedDeliveryDate,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
