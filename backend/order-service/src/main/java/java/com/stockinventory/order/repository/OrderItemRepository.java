package com.stockinventory.order.repository;

import com.stockinventory.order.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByCustomerOrderId(Long orderId);

    List<OrderItem> findByProductId(Long productId);

    void deleteByCustomerOrderId(Long orderId);
}