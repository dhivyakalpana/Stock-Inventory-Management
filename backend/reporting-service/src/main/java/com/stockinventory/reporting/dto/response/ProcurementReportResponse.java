
package com.stockinventory.reporting.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProcurementReportResponse(

        Long procurementId,

        String purchaseOrderNumber,

        Long supplierId,

        String supplierName,

        Long warehouseId,

        String status,

        BigDecimal totalAmount,

        LocalDateTime orderDate,

        LocalDateTime expectedDeliveryDate

) {
}
