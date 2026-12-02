package com.stockinventory.order.dto.response;

import com.stockinventory.order.enums.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(

        Long id,
        String orderNumber,
        Long customerId,
        String customerName,
        String customerEmail,
        BigDecimal totalAmount,
        OrderStatus status,
        String shippingAddress,
        String notes,
        List<OrderItemResponse> items,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {
}