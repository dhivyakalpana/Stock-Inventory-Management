
package com.stockinventory.procurement.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

@FeignClient(
        name = "warehouse-service",
        path = "/api/warehouses"
)
public interface WarehouseClient {

    @GetMapping("/{id}")
    Map<String, Object> getWarehouseById(
            @PathVariable("id") Long id
    );
}
