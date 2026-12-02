package com.stockinventory.order.service;

import com.stockinventory.order.dto.request.OrderRequest;
import com.stockinventory.order.dto.request.OrderStatusRequest;
import com.stockinventory.order.dto.response.OrderResponse;
import com.stockinventory.order.enums.OrderStatus;

import java.util.List;

public interface OrderService {

    OrderResponse createOrder(OrderRequest request);

    List<OrderResponse> getAllOrders();

    OrderResponse getOrderById(Long id);

    OrderResponse getOrderByNumber(String orderNumber);

    List<OrderResponse> getOrdersByCustomer(Long customerId);

    List<OrderResponse> getOrdersByStatus(OrderStatus status);

    OrderResponse updateOrderStatus(
            Long id,
            OrderStatusRequest request
    );

    OrderResponse cancelOrder(Long id);

    void deleteOrder(Long id);
}