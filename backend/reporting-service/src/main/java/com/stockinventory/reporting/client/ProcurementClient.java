
package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.ProcurementServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "procurement-service",
        path = "/api/procurement"
)
public interface ProcurementClient {

    @GetMapping
    List<ProcurementServiceResponse> getAllProcurementOrders();

    @GetMapping("/{id}")
    ProcurementServiceResponse getProcurementOrderById(
            @PathVariable("id") Long id
    );
}
