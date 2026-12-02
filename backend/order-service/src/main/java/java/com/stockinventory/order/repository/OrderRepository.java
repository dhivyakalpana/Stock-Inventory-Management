package com.stockinventory.order.repository;

import com.stockinventory.order.entity.CustomerOrder;
import com.stockinventory.order.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {

    Optional<CustomerOrder> findByOrderNumber(String orderNumber);

    boolean existsByOrderNumber(String orderNumber);

    List<CustomerOrder> findByCustomerId(Long customerId);

    List<CustomerOrder> findByStatus(OrderStatus status);

    List<CustomerOrder> findByCustomerIdAndStatus(
            Long customerId,
            OrderStatus status
    );
}