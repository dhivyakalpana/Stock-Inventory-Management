package com.stockinventory.procurement.dto.response;

import java.math.BigDecimal;

public record PurchaseOrderItemResponse(

        Long id,

        Long productId,

        Integer quantity,

        Integer receivedQuantity,

        BigDecimal unitPrice,

        BigDecimal subtotal

) {
}