package com.stockinventory.order.dto.request;

import com.stockinventory.order.enums.OrderStatus;
import jakarta.validation.constraints.NotNull;

public record OrderStatusRequest(

        @NotNull(message = "Order status is required")
        OrderStatus status

) {
}