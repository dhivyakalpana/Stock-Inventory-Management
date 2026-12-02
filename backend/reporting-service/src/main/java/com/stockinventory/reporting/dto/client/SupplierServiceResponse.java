
package com.stockinventory.reporting.dto.client;

import java.time.LocalDateTime;

public record SupplierServiceResponse(

        Long id,

        String supplierName,

        String supplierCode,

        String contactPerson,

        String email,

        String phone,

        String address,

        String status,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
