package com.stockinventory.order.service;

import com.stockinventory.order.dto.request.OrderItemRequest;
import com.stockinventory.order.dto.request.OrderRequest;
import com.stockinventory.order.dto.request.OrderStatusRequest;
import com.stockinventory.order.dto.response.OrderItemResponse;
import com.stockinventory.order.dto.response.OrderResponse;
import com.stockinventory.order.entity.CustomerOrder;
import com.stockinventory.order.entity.OrderItem;
import com.stockinventory.order.enums.OrderStatus;
import com.stockinventory.order.exception.InvalidOrderException;
import com.stockinventory.order.exception.OrderNotFoundException;
import com.stockinventory.order.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;

    public OrderServiceImpl(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public OrderResponse createOrder(OrderRequest request) {

        CustomerOrder order = new CustomerOrder();

        order.setOrderNumber("ORD-" + UUID.randomUUID()
                .toString().substring(0, 8).toUpperCase());

        order.setCustomerId(request.customerId());
        order.setCustomerName(request.customerName());
        order.setCustomerEmail(request.customerEmail());
        order.setShippingAddress(request.shippingAddress());
        order.setNotes(request.notes());
        order.setStatus(OrderStatus.PENDING);

        BigDecimal totalAmount = BigDecimal.ZERO;

        for (OrderItemRequest itemRequest : request.items()) {

            if (itemRequest.unitPrice().compareTo(BigDecimal.ZERO) <= 0) {
                throw new InvalidOrderException(
                        "Product unit price must be greater than zero"
                );
            }

            BigDecimal subtotal = itemRequest.unitPrice()
                    .multiply(BigDecimal.valueOf(itemRequest.quantity()));

            OrderItem item = new OrderItem();

            item.setProductId(itemRequest.productId());
            item.setQuantity(itemRequest.quantity());
            item.setUnitPrice(itemRequest.unitPrice());
            item.setSubtotal(subtotal);

            order.addItem(item);

            totalAmount = totalAmount.add(subtotal);
        }

        order.setTotalAmount(totalAmount);

        CustomerOrder savedOrder = orderRepository.save(order);

        return mapToResponse(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {

        return orderRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {

        CustomerOrder order = findOrderById(id);

        return mapToResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getOrderByNumber(String orderNumber) {

        CustomerOrder order = orderRepository
                .findByOrderNumber(orderNumber)
                .orElseThrow(() -> new OrderNotFoundException(
                        "Order not found with number: " + orderNumber
                ));

        return mapToResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByCustomer(Long customerId) {

        return orderRepository.findByCustomerId(customerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByStatus(OrderStatus status) {

        return orderRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public OrderResponse updateOrderStatus(
            Long id,
            OrderStatusRequest request) {

        CustomerOrder order = findOrderById(id);

        OrderStatus newStatus = request.status();

        validateStatusTransition(order.getStatus(), newStatus);

        order.setStatus(newStatus);

        CustomerOrder updatedOrder = orderRepository.save(order);

        return mapToResponse(updatedOrder);
    }

    @Override
    public OrderResponse cancelOrder(Long id) {

        CustomerOrder order = findOrderById(id);

        if (order.getStatus() == OrderStatus.SHIPPED
                || order.getStatus() == OrderStatus.DELIVERED
                || order.getStatus() == OrderStatus.CANCELLED) {

            throw new InvalidOrderException(
                    "This order cannot be cancelled in its current status"
            );
        }

        order.setStatus(OrderStatus.CANCELLED);

        CustomerOrder updatedOrder = orderRepository.save(order);

        return mapToResponse(updatedOrder);
    }

    @Override
    public void deleteOrder(Long id) {

        CustomerOrder order = findOrderById(id);

        if (order.getStatus() != OrderStatus.CANCELLED) {
            throw new InvalidOrderException(
                    "Only cancelled orders can be deleted"
            );
        }

        orderRepository.delete(order);
    }

    private CustomerOrder findOrderById(Long id) {

        return orderRepository.findById(id)
                .orElseThrow(() -> new OrderNotFoundException(
                        "Order not found with ID: " + id
                ));
    }

    private void validateStatusTransition(
            OrderStatus currentStatus,
            OrderStatus newStatus) {

        if (currentStatus == OrderStatus.CANCELLED
                || currentStatus == OrderStatus.DELIVERED) {

            throw new InvalidOrderException(
                    "Order status cannot be changed from " + currentStatus
            );
        }

        if (newStatus == OrderStatus.PENDING
                || newStatus == OrderStatus.CANCELLED) {

            throw new InvalidOrderException(
                    "Use the appropriate order operation for this status"
            );
        }

        boolean validTransition = switch (currentStatus) {
            case PENDING -> newStatus == OrderStatus.CONFIRMED;
            case CONFIRMED -> newStatus == OrderStatus.PROCESSING;
            case PROCESSING -> newStatus == OrderStatus.SHIPPED;
            case SHIPPED -> newStatus == OrderStatus.DELIVERED;
            default -> false;
        };

        if (!validTransition) {
            throw new InvalidOrderException(
                    "Invalid order status transition from "
                            + currentStatus + " to " + newStatus
            );
        }
    }

    private OrderResponse mapToResponse(CustomerOrder order) {

        List<OrderItemResponse> itemResponses = order.getItems()
                .stream()
                .map(this::mapItemToResponse)
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getOrderNumber(),
                order.getCustomerId(),
                order.getCustomerName(),
                order.getCustomerEmail(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getShippingAddress(),
                order.getNotes(),
                itemResponses,
                order.getCreatedAt(),
                order.getUpdatedAt()
        );
    }

    private OrderItemResponse mapItemToResponse(OrderItem item) {

        return new OrderItemResponse(
                item.getId(),
                item.getProductId(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getSubtotal()
        );
    }
}