
package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.OrderServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "order-service",
        path = "/api/orders"
)
public interface OrderClient {

    @GetMapping
    List<OrderServiceResponse> getAllOrders();

    @GetMapping("/{id}")
    OrderServiceResponse getOrderById(
            @PathVariable("id") Long id
    );
}
