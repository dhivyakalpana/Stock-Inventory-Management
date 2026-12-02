
package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.InventoryServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "inventory-service",
        path = "/api/inventory"
)
public interface InventoryClient {

    @GetMapping
    List<InventoryServiceResponse> getAllInventory();

    @GetMapping("/{id}")
    InventoryServiceResponse getInventoryById(
            @PathVariable("id") Long id
    );
}
