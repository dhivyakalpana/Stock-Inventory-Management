package com.stockinventory.procurement.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;
import java.util.List;

public record PurchaseOrderUpdateRequest(

        @Positive
        Long supplierId,

        @Positive
        Long warehouseId,

        LocalDate expectedDeliveryDate,

        String notes,

        @NotEmpty
        List<@Valid PurchaseOrderItemRequest> items

) {
}