
package com.stockinventory.inventory.service;

import com.stockinventory.inventory.dto.request.InventoryRequest;
import com.stockinventory.inventory.dto.request.StockAdjustmentRequest;
import com.stockinventory.inventory.dto.request.StockMovementRequest;
import com.stockinventory.inventory.dto.response.InventoryResponse;
import com.stockinventory.inventory.dto.response.StockMovementResponse;

import java.util.List;

public interface InventoryService {

 InventoryResponse createInventory(InventoryRequest request);

 List<InventoryResponse> getAllInventory();

 InventoryResponse getInventoryById(Long id);

 List<InventoryResponse> getInventoryByProductId(Long productId);

 InventoryResponse updateInventory(Long id, InventoryRequest request);

 void deleteInventory(Long id);

 InventoryResponse processStockMovement(StockMovementRequest request);

 InventoryResponse adjustStock(StockAdjustmentRequest request);

 List<StockMovementResponse> getStockMovements(Long inventoryId);
}
