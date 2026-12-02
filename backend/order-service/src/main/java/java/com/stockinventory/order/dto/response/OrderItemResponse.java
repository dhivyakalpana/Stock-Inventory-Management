package com.stockinventory.order.dto.response;

import java.math.BigDecimal;

public record OrderItemResponse(

        Long id,
        Long productId,
        Integer quantity,
        BigDecimal unitPrice,
        BigDecimal subtotal

) {
}