
package com.stockinventory.product.service;

import com.stockinventory.product.dto.request.ProductRequest;
import com.stockinventory.product.dto.request.ProductUpdateRequest;
import com.stockinventory.product.dto.response.ProductResponse;
import com.stockinventory.product.enums.ProductStatus;

import java.util.List;

public interface ProductService {

 ProductResponse createProduct(ProductRequest request);

 List<ProductResponse> getAllProducts();

 ProductResponse getProductById(Long id);

 ProductResponse getProductBySku(String sku);

 ProductResponse updateProduct(Long id, ProductUpdateRequest request);

 ProductResponse updateProductStatus(Long id, ProductStatus status);

 void deleteProduct(Long id);

 List<ProductResponse> getProductsByCategory(String category);

 List<ProductResponse> getProductsByStatus(ProductStatus status);

 List<ProductResponse> searchProducts(String name);
}
