
package com.stockinventory.reporting.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OrderReportResponse(

        Long orderId,

        String orderNumber,

        Long customerId,

        Long warehouseId,

        String status,

        BigDecimal totalAmount,

        LocalDateTime orderDate,

        LocalDateTime expectedDeliveryDate

) {
}
