
package com.stockinventory.warehouse.service;

import com.stockinventory.warehouse.dto.request.WarehouseRequest;
import com.stockinventory.warehouse.dto.request.WarehouseUpdateRequest;
import com.stockinventory.warehouse.dto.response.WarehouseResponse;
import com.stockinventory.warehouse.entity.Warehouse;
import com.stockinventory.warehouse.entity.WarehouseStatus;
import com.stockinventory.warehouse.exception.WarehouseAlreadyExistsException;
import com.stockinventory.warehouse.exception.WarehouseNotFoundException;
import com.stockinventory.warehouse.repository.WarehouseRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class WarehouseServiceImpl implements WarehouseService {

    private final WarehouseRepository warehouseRepository;

    public WarehouseServiceImpl(WarehouseRepository warehouseRepository) {
        this.warehouseRepository = warehouseRepository;
    }

    @Override
    public WarehouseResponse createWarehouse(WarehouseRequest request) {

        if (warehouseRepository.existsByWarehouseCode(request.warehouseCode())) {
            throw new WarehouseAlreadyExistsException(
                    "Warehouse code already exists: " + request.warehouseCode()
            );
        }

        Warehouse warehouse = new Warehouse();

        warehouse.setWarehouseName(request.warehouseName());
        warehouse.setWarehouseCode(request.warehouseCode());
        warehouse.setLocation(request.location());
        warehouse.setAddress(request.address());
        warehouse.setContactPerson(request.contactPerson());
        warehouse.setContactNumber(request.contactNumber());
        warehouse.setStatus(WarehouseStatus.ACTIVE);

        Warehouse savedWarehouse = warehouseRepository.save(warehouse);

        return mapToResponse(savedWarehouse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<WarehouseResponse> getAllWarehouses() {
        return warehouseRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public WarehouseResponse getWarehouseById(Long id) {
        return mapToResponse(findWarehouse(id));
    }

    @Override
    @Transactional(readOnly = true)
    public WarehouseResponse getWarehouseByCode(String warehouseCode) {

        Warehouse warehouse = warehouseRepository
                .findByWarehouseCode(warehouseCode)
                .orElseThrow(() -> new WarehouseNotFoundException(
                        "Warehouse not found with code: " + warehouseCode
                ));

        return mapToResponse(warehouse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<WarehouseResponse> getWarehousesByLocation(String location) {
        return warehouseRepository.findByLocationContainingIgnoreCase(location)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<WarehouseResponse> getWarehousesByStatus(WarehouseStatus status) {
        return warehouseRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<WarehouseResponse> searchWarehouses(String warehouseName) {
        return warehouseRepository.findByWarehouseNameContainingIgnoreCase(warehouseName)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public WarehouseResponse updateWarehouse(
            Long id,
            WarehouseUpdateRequest request
    ) {
        Warehouse warehouse = findWarehouse(id);

        warehouse.setWarehouseName(request.warehouseName());
        warehouse.setLocation(request.location());
        warehouse.setAddress(request.address());
        warehouse.setContactPerson(request.contactPerson());
        warehouse.setContactNumber(request.contactNumber());

        return mapToResponse(warehouseRepository.save(warehouse));
    }

    @Override
    public WarehouseResponse updateWarehouseStatus(
            Long id,
            WarehouseStatus status
    ) {
        Warehouse warehouse = findWarehouse(id);

        warehouse.setStatus(status);

        return mapToResponse(warehouseRepository.save(warehouse));
    }

    @Override
    public void deleteWarehouse(Long id) {
        Warehouse warehouse = findWarehouse(id);
        warehouseRepository.delete(warehouse);
    }

    private Warehouse findWarehouse(Long id) {
        return warehouseRepository.findById(id)
                .orElseThrow(() -> new WarehouseNotFoundException(
                        "Warehouse not found with ID: " + id
                ));
    }

    private WarehouseResponse mapToResponse(Warehouse warehouse) {
        return new WarehouseResponse(
                warehouse.getId(),
                warehouse.getWarehouseName(),
                warehouse.getWarehouseCode(),
                warehouse.getLocation(),
                warehouse.getAddress(),
                warehouse.getContactPerson(),
                warehouse.getContactNumber(),
                warehouse.getStatus(),
                warehouse.getCreatedAt(),
                warehouse.getUpdatedAt()
        );
    }
}
