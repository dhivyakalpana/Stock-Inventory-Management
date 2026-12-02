
package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.SupplierServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "supplier-service",
        path = "/api/suppliers"
)
public interface SupplierClient {

    @GetMapping
    List<SupplierServiceResponse> getAllSuppliers();

    @GetMapping("/{id}")
    SupplierServiceResponse getSupplierById(
            @PathVariable("id") Long id
    );
}
