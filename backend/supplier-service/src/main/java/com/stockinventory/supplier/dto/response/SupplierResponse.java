package com.stockinventory.supplier.dto.response;

import com.stockinventory.supplier.enums.SupplierStatus;

import java.time.LocalDateTime;

public record SupplierResponse(
        Long id,
        String supplierName,
        String supplierCode,
        String email,
        String phoneNumber,
        String address,
        String city,
        String state,
        String country,
        String postalCode,
        String contactPerson,
        SupplierStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}