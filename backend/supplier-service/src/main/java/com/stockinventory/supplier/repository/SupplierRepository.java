package com.stockinventory.supplier.repository;

import com.stockinventory.supplier.entity.Supplier;
import com.stockinventory.supplier.enums.SupplierStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {

    Optional<Supplier> findBySupplierCode(String supplierCode);

    boolean existsBySupplierCode(String supplierCode);

    boolean existsByEmail(String email);

    List<Supplier> findByStatus(SupplierStatus status);

    List<Supplier> findByCityIgnoreCase(String city);

    List<Supplier> findBySupplierNameContainingIgnoreCase(String supplierName);

    List<Supplier> findBySupplierNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrSupplierCodeContainingIgnoreCase(
            String supplierName,
            String email,
            String supplierCode
    );
}