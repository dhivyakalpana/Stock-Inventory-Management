package com.stockinventory.procurement.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;
import java.util.List;

public record PurchaseOrderRequest(

        @NotNull
        @Positive
        Long supplierId,

        @NotNull
        @Positive
        Long warehouseId,

        LocalDate expectedDeliveryDate,

        String notes,

        @NotEmpty
        List<@Valid PurchaseOrderItemRequest> items

) {
}