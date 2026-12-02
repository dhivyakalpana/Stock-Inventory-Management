
package com.stockinventory.warehouse.repository;

import com.stockinventory.warehouse.entity.Warehouse;
import com.stockinventory.warehouse.entity.WarehouseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {

    // Find warehouse using its unique warehouse code
    Optional<Warehouse> findByWarehouseCode(String warehouseCode);

    // Check whether warehouse code already exists
    boolean existsByWarehouseCode(String warehouseCode);

    // Find warehouses by location
    List<Warehouse> findByLocationContainingIgnoreCase(String location);

    // Find warehouses by status
    List<Warehouse> findByStatus(WarehouseStatus status);

    // Find warehouses by name
    List<Warehouse> findByWarehouseNameContainingIgnoreCase(String warehouseName);
}

