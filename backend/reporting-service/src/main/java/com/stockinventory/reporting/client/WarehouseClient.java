package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.WarehouseServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "warehouse-service",
        path = "/api/warehouses"
)
public interface WarehouseClient {

    @GetMapping
    List<WarehouseServiceResponse> getAllWarehouses();

    @GetMapping("/{id}")
    WarehouseServiceResponse getWarehouseById(
            @PathVariable("id") Long id
    );
}
