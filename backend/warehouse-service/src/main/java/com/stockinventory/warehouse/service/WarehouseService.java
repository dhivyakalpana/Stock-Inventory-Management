
package com.stockinventory.warehouse.service;

import com.stockinventory.warehouse.dto.request.WarehouseRequest;
import com.stockinventory.warehouse.dto.request.WarehouseUpdateRequest;
import com.stockinventory.warehouse.dto.response.WarehouseResponse;
import com.stockinventory.warehouse.entity.WarehouseStatus;

import java.util.List;

public interface WarehouseService {

    WarehouseResponse createWarehouse(WarehouseRequest request);

    List<WarehouseResponse> getAllWarehouses();

    WarehouseResponse getWarehouseById(Long id);

    WarehouseResponse getWarehouseByCode(String warehouseCode);

    List<WarehouseResponse> getWarehousesByLocation(String location);

    List<WarehouseResponse> getWarehousesByStatus(WarehouseStatus status);

    List<WarehouseResponse> searchWarehouses(String warehouseName);

    WarehouseResponse updateWarehouse(Long id, WarehouseUpdateRequest request);

    WarehouseResponse updateWarehouseStatus(Long id, WarehouseStatus status);

    void deleteWarehouse(Long id);
}
