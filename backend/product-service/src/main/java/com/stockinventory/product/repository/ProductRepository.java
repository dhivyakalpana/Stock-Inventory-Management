
package com.stockinventory.product.repository;

import com.stockinventory.product.entity.Product;
import com.stockinventory.product.enums.ProductStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Find a product using its unique SKU
    Optional<Product> findBySku(String sku);

    // Check whether a SKU already exists
    boolean existsBySku(String sku);

    // Find products by category
    List<Product> findByCategory(String category);

    // Find products by status
    List<Product> findByStatus(ProductStatus status);

    // Find products by category and status
    List<Product> findByCategoryAndStatus(
            String category,
            ProductStatus status
    );

    // Search products by name (case-insensitive)
    List<Product> findByNameContainingIgnoreCase(String name);
}