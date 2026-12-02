
package com.stockinventory.inventory.service.impl;

import com.stockinventory.inventory.dto.request.InventoryRequest;
import com.stockinventory.inventory.dto.request.StockAdjustmentRequest;
import com.stockinventory.inventory.dto.request.StockMovementRequest;
import com.stockinventory.inventory.dto.response.InventoryResponse;
import com.stockinventory.inventory.dto.response.StockMovementResponse;
import com.stockinventory.inventory.entity.Inventory;
import com.stockinventory.inventory.enums.MovementType;
import com.stockinventory.inventory.entity.StockMovement;
import com.stockinventory.inventory.exception.InsufficientStockException;
import com.stockinventory.inventory.exception.InventoryNotFoundException;
import com.stockinventory.inventory.repository.InventoryRepository;
import com.stockinventory.inventory.repository.StockMovementRepository;
import com.stockinventory.inventory.service.InventoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class InventoryServiceImpl implements InventoryService {

    private final InventoryRepository inventoryRepository;
    private final StockMovementRepository stockMovementRepository;

    public InventoryServiceImpl(
            InventoryRepository inventoryRepository,
            StockMovementRepository stockMovementRepository) {

        this.inventoryRepository = inventoryRepository;
        this.stockMovementRepository = stockMovementRepository;
    }

    @Override
    public InventoryResponse createInventory(InventoryRequest request) {

        if (inventoryRepository.existsByProductIdAndWarehouseId(
                request.productId(), request.warehouseId())) {
            throw new IllegalArgumentException(
                    "Inventory already exists for this product and warehouse");
        }

        Inventory inventory = new Inventory();
        inventory.setProductId(request.productId());
        inventory.setWarehouseId(request.warehouseId());
        inventory.setQuantityAvailable(0);
        inventory.setQuantityReserved(0);
        inventory.setReorderLevel(request.reorderLevel());

        Inventory savedInventory = inventoryRepository.save(inventory);

        return mapToInventoryResponse(savedInventory);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getAllInventory() {

        return inventoryRepository.findAll()
                .stream()
                .map(this::mapToInventoryResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public InventoryResponse getInventoryById(Long id) {

        Inventory inventory = getInventoryOrThrow(id);

        return mapToInventoryResponse(inventory);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getInventoryByProductId(Long productId) {

        return inventoryRepository.findByProductId(productId)
                .stream()
                .map(this::mapToInventoryResponse)
                .toList();
    }

    @Override
    public InventoryResponse updateInventory(
            Long id,
            InventoryRequest request) {

        Inventory inventory = getInventoryOrThrow(id);

        boolean duplicate = inventoryRepository
                .findByProductIdAndWarehouseId(
                        request.productId(), request.warehouseId())
                .filter(existing -> !existing.getId().equals(id))
                .isPresent();

        if (duplicate) {
            throw new IllegalArgumentException(
                    "Inventory already exists for this product and warehouse");
        }

        inventory.setProductId(request.productId());
        inventory.setWarehouseId(request.warehouseId());
        inventory.setReorderLevel(request.reorderLevel());

        Inventory updatedInventory = inventoryRepository.save(inventory);

        return mapToInventoryResponse(updatedInventory);
    }

    @Override
    public void deleteInventory(Long id) {

        Inventory inventory = getInventoryOrThrow(id);

        inventoryRepository.delete(inventory);
    }

    @Override
    public InventoryResponse processStockMovement(
            StockMovementRequest request) {

        Inventory inventory = inventoryRepository
                .findByIdForUpdate(request.inventoryId())
                .orElseThrow(() -> new InventoryNotFoundException(
                        "Inventory not found with ID: " + request.inventoryId()));

        int quantity = request.quantity();

        switch (request.movementType()) {

            case IN -> inventory.setQuantityAvailable(
                    inventory.getQuantityAvailable() + quantity);

            case OUT -> {
                if (inventory.getQuantityAvailable() < quantity) {
                    throw new InsufficientStockException(
                            "Insufficient available stock");
                }

                inventory.setQuantityAvailable(
                        inventory.getQuantityAvailable() - quantity);
            }

            case ADJUSTMENT -> {
                int newQuantity =
                        inventory.getQuantityAvailable() + quantity;

                if (newQuantity < 0) {
                    throw new InsufficientStockException(
                            "Stock quantity cannot become negative");
                }

                inventory.setQuantityAvailable(newQuantity);
            }
        }

        inventoryRepository.save(inventory);

        StockMovement movement = new StockMovement();
        movement.setInventory(inventory);
        movement.setMovementType(request.movementType());
        movement.setQuantity(quantity);
        movement.setReferenceNumber(request.referenceNumber());
        movement.setRemarks(request.remarks());

        stockMovementRepository.save(movement);

        return mapToInventoryResponse(inventory);
    }

    @Override
    public InventoryResponse adjustStock(StockAdjustmentRequest request) {

        Inventory inventory = inventoryRepository
                .findByIdForUpdate(request.inventoryId())
                .orElseThrow(() -> new InventoryNotFoundException(
                        "Inventory not found with ID: " + request.inventoryId()));

        int newQuantity =
                inventory.getQuantityAvailable() + request.quantity();

        if (newQuantity < 0) {
            throw new InsufficientStockException(
                    "Stock adjustment cannot make quantity negative");
        }

        inventory.setQuantityAvailable(newQuantity);

        inventoryRepository.save(inventory);

        StockMovement movement = new StockMovement();
        movement.setInventory(inventory);
        movement.setMovementType(MovementType.ADJUSTMENT);
        movement.setQuantity(request.quantity());
        movement.setRemarks(request.remarks());

        stockMovementRepository.save(movement);

        return mapToInventoryResponse(inventory);
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockMovementResponse> getStockMovements(Long inventoryId) {

        getInventoryOrThrow(inventoryId);

        return stockMovementRepository
                .findByInventoryIdOrderByCreatedAtDesc(inventoryId)
                .stream()
                .map(this::mapToStockMovementResponse)
                .toList();
    }

    private Inventory getInventoryOrThrow(Long id) {

        return inventoryRepository.findById(id)
                .orElseThrow(() -> new InventoryNotFoundException(
                        "Inventory not found with ID: " + id));
    }

    private InventoryResponse mapToInventoryResponse(Inventory inventory) {

        boolean lowStock =
                inventory.getQuantityAvailable() <= inventory.getReorderLevel();

        return new InventoryResponse(
                inventory.getId(),
                inventory.getProductId(),
                inventory.getWarehouseId(),
                inventory.getQuantityAvailable(),
                inventory.getQuantityReserved(),
                inventory.getReorderLevel(),
                lowStock,
                inventory.getCreatedAt(),
                inventory.getUpdatedAt()
        );
    }

    private StockMovementResponse mapToStockMovementResponse(
            StockMovement movement) {

        return new StockMovementResponse(
                movement.getId(),
                movement.getInventory().getId(),
                movement.getMovementType(),
                movement.getQuantity(),
                movement.getReferenceNumber(),
                movement.getRemarks(),
                movement.getCreatedAt()
        );
    }
}
