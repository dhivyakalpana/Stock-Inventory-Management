
package com.stockinventory.product.controller;

import com.stockinventory.product.dto.request.ProductRequest;
import com.stockinventory.product.dto.request.ProductUpdateRequest;
import com.stockinventory.product.dto.response.ProductResponse;
import com.stockinventory.product.enums.ProductStatus;
import com.stockinventory.product.service.ProductService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

 private final ProductService productService;

 public ProductController(ProductService productService) {
  this.productService = productService;
 }

 // Create a new product
 @PostMapping
 public ResponseEntity<ProductResponse> createProduct(
         @Valid @RequestBody ProductRequest request) {

  ProductResponse response = productService.createProduct(request);

  return ResponseEntity.status(HttpStatus.CREATED).body(response);
 }

 // Get all products
 @GetMapping
 public ResponseEntity<List<ProductResponse>> getAllProducts() {

  return ResponseEntity.ok(productService.getAllProducts());
 }

 // Get product by ID
 @GetMapping("/{id}")
 public ResponseEntity<ProductResponse> getProductById(
         @PathVariable Long id) {

  return ResponseEntity.ok(productService.getProductById(id));
 }

 // Get product by SKU
 @GetMapping("/sku/{sku}")
 public ResponseEntity<ProductResponse> getProductBySku(
         @PathVariable String sku) {

  return ResponseEntity.ok(productService.getProductBySku(sku));
 }

 // Get products by category
 @GetMapping("/category/{category}")
 public ResponseEntity<List<ProductResponse>> getProductsByCategory(
         @PathVariable String category) {

  return ResponseEntity.ok(
          productService.getProductsByCategory(category)
  );
 }

 // Get products by status
 @GetMapping("/status/{status}")
 public ResponseEntity<List<ProductResponse>> getProductsByStatus(
         @PathVariable ProductStatus status) {

  return ResponseEntity.ok(
          productService.getProductsByStatus(status)
  );
 }

 // Search products by name
 @GetMapping("/search")
 public ResponseEntity<List<ProductResponse>> searchProducts(
         @RequestParam String name) {

  return ResponseEntity.ok(productService.searchProducts(name));
 }

 // Update product details
 @PutMapping("/{id}")
 public ResponseEntity<ProductResponse> updateProduct(
         @PathVariable Long id,
         @Valid @RequestBody ProductUpdateRequest request) {

  return ResponseEntity.ok(
          productService.updateProduct(id, request)
  );
 }

 // Update product status
 @PatchMapping("/{id}/status")
 public ResponseEntity<ProductResponse> updateProductStatus(
         @PathVariable Long id,
         @RequestParam ProductStatus status) {

  return ResponseEntity.ok(
          productService.updateProductStatus(id, status)
  );
 }

 // Delete product
 @DeleteMapping("/{id}")
 public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {

  productService.deleteProduct(id);

  return ResponseEntity.noContent().build();
 }
}

