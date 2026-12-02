package com.stockinventory.procurement.dto.request;

import com.stockinventory.procurement.enums.PurchaseOrderStatus;
import jakarta.validation.constraints.NotNull;

public record PurchaseOrderStatusRequest(

        @NotNull
        PurchaseOrderStatus status

) {
}