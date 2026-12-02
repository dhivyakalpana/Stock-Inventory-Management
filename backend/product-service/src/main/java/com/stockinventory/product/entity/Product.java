
package com.stockinventory.product.entity;

import com.stockinventory.product.enums.ProductStatus;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "products",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_product_sku",
                        columnNames = "sku"
                )
        }
)
public class Product {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(nullable = false, length = 150)
 private String name;

 @Column(nullable = false, unique = true, length = 50)
 private String sku;

 @Column(length = 1000)
 private String description;

 @Column(nullable = false, length = 100)
 private String category;

 @Column(nullable = false, precision = 12, scale = 2)
 private BigDecimal price;

 @Column(nullable = false, length = 30)
 private String unit;

 @Enumerated(EnumType.STRING)
 @Column(nullable = false, length = 20)
 private ProductStatus status;

 @Column(nullable = false, updatable = false)
 private LocalDateTime createdAt;

 @Column(nullable = false)
 private LocalDateTime updatedAt;

 @PrePersist
 protected void onCreate() {
  LocalDateTime now = LocalDateTime.now();

  createdAt = now;
  updatedAt = now;

  if (status == null) {
   status = ProductStatus.ACTIVE;
  }
 }

 @PreUpdate
 protected void onUpdate() {
  updatedAt = LocalDateTime.now();
 }

 public Product() {
 }

 public Long getId() {
  return id;
 }

 public void setId(Long id) {
  this.id = id;
 }

 public String getName() {
  return name;
 }

 public void setName(String name) {
  this.name = name;
 }

 public String getSku() {
  return sku;
 }

 public void setSku(String sku) {
  this.sku = sku;
 }

 public String getDescription() {
  return description;
 }

 public void setDescription(String description) {
  this.description = description;
 }

 public String getCategory() {
  return category;
 }

 public void setCategory(String category) {
  this.category = category;
 }

 public BigDecimal getPrice() {
  return price;
 }

 public void setPrice(BigDecimal price) {
  this.price = price;
 }

 public String getUnit() {
  return unit;
 }

 public void setUnit(String unit) {
  this.unit = unit;
 }

 public ProductStatus getStatus() {
  return status;
 }

 public void setStatus(ProductStatus status) {
  this.status = status;
 }

 public LocalDateTime getCreatedAt() {
  return createdAt;
 }

 public LocalDateTime getUpdatedAt() {
  return updatedAt;
 }
}
