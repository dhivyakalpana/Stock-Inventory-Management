package com.stockinventory.reporting.dto.response;

public record SupplierReportResponse(

        Long supplierId,

        String supplierName,

        String supplierCode,

        String contactPerson,

        String email,

        String phone,

        String status

) {
}

