
package com.stockinventory.procurement.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@FeignClient(
        name = "inventory-service",
        path = "/api/inventory"
)
public interface InventoryClient {

    @PostMapping("/receipts")
    Map<String, Object> recordStockReceipt(
            @RequestBody Map<String, Object> receiptRequest
    );
}
