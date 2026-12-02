package com.stockinventory.order.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record OrderRequest(

        @NotNull(message = "Customer ID is required")
        Long customerId,

        @NotBlank(message = "Customer name is required")
        String customerName,

        @Email(message = "Please provide a valid email address")
        String customerEmail,

        @NotBlank(message = "Shipping address is required")
        String shippingAddress,

        String notes,

        @NotEmpty(message = "Order must contain at least one item")
        List<@Valid OrderItemRequest> items

) {
}