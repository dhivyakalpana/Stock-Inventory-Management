package com.stockinventory.procurement.service;

import com.stockinventory.procurement.dto.request.PurchaseOrderRequest;
import com.stockinventory.procurement.dto.request.PurchaseOrderStatusRequest;
import com.stockinventory.procurement.dto.request.PurchaseOrderUpdateRequest;
import com.stockinventory.procurement.dto.request.ReceivePurchaseOrderRequest;
import com.stockinventory.procurement.dto.response.PurchaseOrderResponse;

import java.util.List;

public interface PurchaseOrderService {

    PurchaseOrderResponse createPurchaseOrder(PurchaseOrderRequest request);

    List<PurchaseOrderResponse> getAllPurchaseOrders();

    PurchaseOrderResponse getPurchaseOrderById(Long id);

    PurchaseOrderResponse getPurchaseOrderByNumber(String purchaseOrderNumber);

    List<PurchaseOrderResponse> getPurchaseOrdersBySupplier(Long supplierId);

    List<PurchaseOrderResponse> getPurchaseOrdersByWarehouse(Long warehouseId);

    List<PurchaseOrderResponse> getPurchaseOrdersByStatus(String status);

    PurchaseOrderResponse updatePurchaseOrder(
            Long id,
            PurchaseOrderUpdateRequest request
    );

    PurchaseOrderResponse updatePurchaseOrderStatus(
            Long id,
            PurchaseOrderStatusRequest request
    );

    PurchaseOrderResponse receivePurchaseOrder(
            Long id,
            ReceivePurchaseOrderRequest request
    );

    void deletePurchaseOrder(Long id);
}