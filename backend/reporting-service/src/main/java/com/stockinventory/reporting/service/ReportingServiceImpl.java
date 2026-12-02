package com.stockinventory.reporting.service;

import com.stockinventory.reporting.client.*;
import com.stockinventory.reporting.dto.client.*;
import com.stockinventory.reporting.dto.request.ReportRequest;
import com.stockinventory.reporting.dto.response.*;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportingServiceImpl implements ReportingService {

    private final ProductClient productClient;
    private final InventoryClient inventoryClient;
    private final WarehouseClient warehouseClient;
    private final SupplierClient supplierClient;
    private final ProcurementClient procurementClient;
    private final OrderClient orderClient;

    @Override
    public List<ProductReportResponse> getProductReport() {

        return productClient.getAllProducts()
                .stream()
                .map(product -> new ProductReportResponse(
                        product.id(),
                        product.name(),
                        product.sku(),
                        product.category(),
                        product.price(),
                        product.status()
                ))
                .toList();
    }

    @Override
    public List<InventoryReportResponse> getInventoryReport(
            ReportRequest request
    ) {

        Map<Long, ProductServiceResponse> productMap =
                productClient.getAllProducts()
                        .stream()
                        .collect(Collectors.toMap(
                                ProductServiceResponse::id,
                                Function.identity(),
                                (first, second) -> first
                        ));

        Map<Long, WarehouseServiceResponse> warehouseMap =
                warehouseClient.getAllWarehouses()
                        .stream()
                        .collect(Collectors.toMap(
                                WarehouseServiceResponse::id,
                                Function.identity(),
                                (first, second) -> first
                        ));

        return inventoryClient.getAllInventory()
                .stream()
                .filter(inventory ->
                        request == null
                                || request.warehouseId() == null
                                || request.warehouseId().equals(
                                inventory.warehouseId()
                        )
                )
                .filter(inventory ->
                        isWithinDateRange(inventory, request)
                )
                .map(inventory -> {

                    ProductServiceResponse product =
                            productMap.get(inventory.productId());

                    WarehouseServiceResponse warehouse =
                            warehouseMap.get(inventory.warehouseId());

                    return new InventoryReportResponse(
                            inventory.id(),
                            inventory.productId(),
                            product != null ? product.name() : null,
                            inventory.warehouseId(),
                            warehouse != null
                                    ? warehouse.warehouseName()
                                    : null,
                            inventory.quantityAvailable(),
                            inventory.quantityReserved(),
                            inventory.reorderLevel()
                    );
                })
                .toList();
    }

    @Override
    public List<LowStockReportResponse> getLowStockReport(
            Long warehouseId
    ) {

        Map<Long, ProductServiceResponse> productMap =
                productClient.getAllProducts()
                        .stream()
                        .collect(Collectors.toMap(
                                ProductServiceResponse::id,
                                Function.identity(),
                                (first, second) -> first
                        ));

        Map<Long, WarehouseServiceResponse> warehouseMap =
                warehouseClient.getAllWarehouses()
                        .stream()
                        .collect(Collectors.toMap(
                                WarehouseServiceResponse::id,
                                Function.identity(),
                                (first, second) -> first
                        ));

        return inventoryClient.getAllInventory()
                .stream()
                .filter(inventory ->
                        warehouseId == null
                                || warehouseId.equals(
                                inventory.warehouseId()
                        )
                )
                .filter(inventory ->
                        inventory.quantityAvailable() != null
                                && inventory.reorderLevel() != null
                                && inventory.quantityAvailable()
                                <= inventory.reorderLevel()
                )
                .map(inventory -> {

                    ProductServiceResponse product =
                            productMap.get(inventory.productId());

                    WarehouseServiceResponse warehouse =
                            warehouseMap.get(inventory.warehouseId());

                    return new LowStockReportResponse(
                            inventory.productId(),
                            product != null ? product.name() : null,
                            product != null ? product.sku() : null,
                            inventory.warehouseId(),
                            warehouse != null
                                    ? warehouse.warehouseName()
                                    : null,
                            inventory.quantityAvailable(),
                            inventory.reorderLevel()
                    );
                })
                .toList();
    }

    @Override
    public List<SupplierReportResponse> getSupplierReport() {

        return supplierClient.getAllSuppliers()
                .stream()
                .map(supplier -> new SupplierReportResponse(
                        supplier.id(),
                        supplier.supplierName(),
                        supplier.supplierCode(),
                        supplier.contactPerson(),
                        supplier.email(),
                        supplier.phone(),
                        supplier.status()
                ))
                .toList();
    }

    @Override
    public List<ProcurementReportResponse> getProcurementReport() {

        Map<Long, SupplierServiceResponse> supplierMap =
                supplierClient.getAllSuppliers()
                        .stream()
                        .collect(Collectors.toMap(
                                SupplierServiceResponse::id,
                                Function.identity(),
                                (first, second) -> first
                        ));

        return procurementClient.getAllProcurementOrders()
                .stream()
                .map(procurement -> {

                    SupplierServiceResponse supplier =
                            supplierMap.get(procurement.supplierId());

                    return new ProcurementReportResponse(
                            procurement.id(),
                            procurement.purchaseOrderNumber(),
                            procurement.supplierId(),
                            supplier != null
                                    ? supplier.supplierName()
                                    : null,
                            procurement.warehouseId(),
                            procurement.status(),
                            procurement.totalAmount(),
                            procurement.orderDate(),
                            procurement.expectedDeliveryDate()
                    );
                })
                .toList();
    }

    @Override
    public List<OrderReportResponse> getOrderReport() {

        return orderClient.getAllOrders()
                .stream()
                .map(order -> new OrderReportResponse(
                        order.id(),
                        order.orderNumber(),
                        order.customerId(),
                        order.warehouseId(),
                        order.status(),
                        order.totalAmount(),
                        order.orderDate(),
                        order.expectedDeliveryDate()
                ))
                .toList();
    }

    private boolean isWithinDateRange(
            InventoryServiceResponse inventory,
            ReportRequest request
    ) {

        if (request == null) {
            return true;
        }

        if (inventory.createdAt() == null) {
            return request.startDate() == null
                    && request.endDate() == null;
        }

        LocalDate createdDate = inventory.createdAt().toLocalDate();

        return (request.startDate() == null
                || !createdDate.isBefore(request.startDate()))
                && (request.endDate() == null
                || !createdDate.isAfter(request.endDate()));
    }
}
