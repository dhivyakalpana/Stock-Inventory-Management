package com.stockinventory.procurement.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

public record ReceivePurchaseOrderRequest(

        @NotEmpty
        List<@Valid ReceivedItem> items

) {

    public record ReceivedItem(

            @NotNull
            @Positive
            Long purchaseOrderItemId,

            @NotNull
            @Positive
            Integer receivedQuantity

    ) {
    }
}