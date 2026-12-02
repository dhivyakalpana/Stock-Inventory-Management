package com.stockinventory.reporting.client;

import com.stockinventory.reporting.dto.client.ProductServiceResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(
        name = "product-service",
        path = "/api/products"
)
public interface ProductClient {

    @GetMapping
    List<ProductServiceResponse> getAllProducts();

    @GetMapping("/{id}")
    ProductServiceResponse getProductById(
            @PathVariable("id") Long id
    );
}
