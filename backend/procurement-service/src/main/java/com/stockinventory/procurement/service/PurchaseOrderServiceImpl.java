package com.stockinventory.procurement.service;

import com.stockinventory.procurement.dto.request.*;
import com.stockinventory.procurement.dto.response.*;
import com.stockinventory.procurement.entity.*;
import com.stockinventory.procurement.enums.PurchaseOrderStatus;
import com.stockinventory.procurement.exception.*;
import com.stockinventory.procurement.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class PurchaseOrderServiceImpl implements PurchaseOrderService {

    private final PurchaseOrderRepository purchaseOrderRepository;
    private final PurchaseOrderItemRepository purchaseOrderItemRepository;

    public PurchaseOrderServiceImpl(
            PurchaseOrderRepository purchaseOrderRepository,
            PurchaseOrderItemRepository purchaseOrderItemRepository) {

        this.purchaseOrderRepository = purchaseOrderRepository;
        this.purchaseOrderItemRepository = purchaseOrderItemRepository;
    }

    @Override
    public PurchaseOrderResponse createPurchaseOrder(PurchaseOrderRequest request) {

        PurchaseOrder purchaseOrder = new PurchaseOrder();

        purchaseOrder.setPurchaseOrderNumber(
                "PO-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase()
        );

        purchaseOrder.setSupplierId(request.supplierId());
        purchaseOrder.setWarehouseId(request.warehouseId());
        purchaseOrder.setExpectedDeliveryDate(request.expectedDeliveryDate());
        purchaseOrder.setNotes(request.notes());
        purchaseOrder.setStatus(PurchaseOrderStatus.DRAFT);

        purchaseOrder.setTotalAmount(BigDecimal.ZERO);

        PurchaseOrder savedOrder = purchaseOrderRepository.save(purchaseOrder);

        List<PurchaseOrderItem> items = request.items()
                .stream()
                .map(itemRequest -> {

                    PurchaseOrderItem item = new PurchaseOrderItem();

                    item.setPurchaseOrder(savedOrder);
                    item.setProductId(itemRequest.productId());
                    item.setQuantity(itemRequest.quantity());
                    item.setReceivedQuantity(0);
                    item.setUnitPrice(itemRequest.unitPrice());

                    BigDecimal subtotal = itemRequest.unitPrice()
                            .multiply(BigDecimal.valueOf(itemRequest.quantity()));

                    item.setSubtotal(subtotal);

                    return item;
                })
                .toList();

        purchaseOrderItemRepository.saveAll(items);

        savedOrder.setTotalAmount(
                items.stream()
                        .map(PurchaseOrderItem::getSubtotal)
                        .reduce(BigDecimal.ZERO, BigDecimal::add)
        );

        purchaseOrderRepository.save(savedOrder);

        return mapToResponse(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PurchaseOrderResponse> getAllPurchaseOrders() {

        return purchaseOrderRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PurchaseOrderResponse getPurchaseOrderById(Long id) {

        return mapToResponse(findOrderById(id));
    }

    @Override
    @Transactional(readOnly = true)
    public PurchaseOrderResponse getPurchaseOrderByNumber(String number) {

        PurchaseOrder order = purchaseOrderRepository
                .findByPurchaseOrderNumber(number)
                .orElseThrow(() ->
                        new PurchaseOrderNotFoundException(
                                "Purchase order not found: " + number
                        ));

        return mapToResponse(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PurchaseOrderResponse> getPurchaseOrdersBySupplier(Long supplierId) {

        return purchaseOrderRepository.findBySupplierId(supplierId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PurchaseOrderResponse> getPurchaseOrdersByWarehouse(Long warehouseId) {

        return purchaseOrderRepository.findByWarehouseId(warehouseId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PurchaseOrderResponse> getPurchaseOrdersByStatus(String status) {

        try {
            PurchaseOrderStatus orderStatus =
                    PurchaseOrderStatus.valueOf(status.toUpperCase());

            return purchaseOrderRepository.findByStatus(orderStatus)
                    .stream()
                    .map(this::mapToResponse)
                    .toList();

        } catch (IllegalArgumentException exception) {
            throw new InvalidPurchaseOrderException(
                    "Invalid purchase order status: " + status
            );
        }
    }

    @Override
    public PurchaseOrderResponse updatePurchaseOrder(
            Long id,
            PurchaseOrderUpdateRequest request) {

        PurchaseOrder order = findOrderById(id);

        if (order.getStatus() != PurchaseOrderStatus.DRAFT) {
            throw new InvalidPurchaseOrderException(
                    "Only DRAFT purchase orders can be updated"
            );
        }

        if (request.supplierId() != null) {
            order.setSupplierId(request.supplierId());
        }

        if (request.warehouseId() != null) {
            order.setWarehouseId(request.warehouseId());
        }

        order.setExpectedDeliveryDate(request.expectedDeliveryDate());
        order.setNotes(request.notes());

        List<PurchaseOrderItem> oldItems =
                purchaseOrderItemRepository.findByPurchaseOrderId(id);

        purchaseOrderItemRepository.deleteAll(oldItems);

        List<PurchaseOrderItem> newItems = request.items()
                .stream()
                .map(itemRequest -> {

                    PurchaseOrderItem item = new PurchaseOrderItem();

                    item.setPurchaseOrder(order);
                    item.setProductId(itemRequest.productId());
                    item.setQuantity(itemRequest.quantity());
                    item.setReceivedQuantity(0);
                    item.setUnitPrice(itemRequest.unitPrice());

                    item.setSubtotal(
                            itemRequest.unitPrice().multiply(
                                    BigDecimal.valueOf(itemRequest.quantity())
                            )
                    );

                    return item;
                })
                .toList();

        purchaseOrderItemRepository.saveAll(newItems);

        order.setTotalAmount(
                newItems.stream()
                        .map(PurchaseOrderItem::getSubtotal)
                        .reduce(BigDecimal.ZERO, BigDecimal::add)
        );

        purchaseOrderRepository.save(order);

        return mapToResponse(order);
    }

    @Override
    public PurchaseOrderResponse updatePurchaseOrderStatus(
            Long id,
            PurchaseOrderStatusRequest request) {

        PurchaseOrder order = findOrderById(id);

        if (order.getStatus() == PurchaseOrderStatus.CANCELLED
                || order.getStatus() == PurchaseOrderStatus.RECEIVED
                || order.getStatus() == PurchaseOrderStatus.REJECTED) {

            throw new InvalidPurchaseOrderException(
                    "Cannot change the status of a completed or cancelled order"
            );
        }

        order.setStatus(request.status());

        purchaseOrderRepository.save(order);

        return mapToResponse(order);
    }

    @Override
    public PurchaseOrderResponse receivePurchaseOrder(
            Long id,
            ReceivePurchaseOrderRequest request) {

        PurchaseOrder order = findOrderById(id);

        if (order.getStatus() != PurchaseOrderStatus.ORDERED
                && order.getStatus() != PurchaseOrderStatus.PARTIALLY_RECEIVED) {

            throw new InvalidPurchaseOrderException(
                    "Only ORDERED or PARTIALLY_RECEIVED orders can receive items"
            );
        }

        for (ReceivePurchaseOrderRequest.ReceivedItem receivedItem
                : request.items()) {

            PurchaseOrderItem item = purchaseOrderItemRepository
                    .findById(receivedItem.purchaseOrderItemId())
                    .orElseThrow(() ->
                            new InvalidPurchaseOrderException(
                                    "Purchase order item not found"
                            ));

            if (!item.getPurchaseOrder().getId().equals(id)) {
                throw new InvalidPurchaseOrderException(
                        "The item does not belong to this purchase order"
                );
            }

            int newReceivedQuantity =
                    item.getReceivedQuantity() + receivedItem.receivedQuantity();

            if (newReceivedQuantity > item.getQuantity()) {
                throw new InvalidPurchaseOrderException(
                        "Received quantity cannot exceed ordered quantity"
                );
            }

            item.setReceivedQuantity(newReceivedQuantity);

            purchaseOrderItemRepository.save(item);
        }

        List<PurchaseOrderItem> items =
                purchaseOrderItemRepository.findByPurchaseOrderId(id);

        boolean fullyReceived = items.stream()
                .allMatch(item ->
                        item.getReceivedQuantity().equals(item.getQuantity())
                );

        order.setStatus(
                fullyReceived
                        ? PurchaseOrderStatus.RECEIVED
                        : PurchaseOrderStatus.PARTIALLY_RECEIVED
        );

        purchaseOrderRepository.save(order);

        return mapToResponse(order);
    }

    @Override
    public void deletePurchaseOrder(Long id) {

        PurchaseOrder order = findOrderById(id);

        if (order.getStatus() != PurchaseOrderStatus.DRAFT) {
            throw new InvalidPurchaseOrderException(
                    "Only DRAFT purchase orders can be deleted"
            );
        }

        List<PurchaseOrderItem> items =
                purchaseOrderItemRepository.findByPurchaseOrderId(id);

        purchaseOrderItemRepository.deleteAll(items);
        purchaseOrderRepository.delete(order);
    }

    private PurchaseOrder findOrderById(Long id) {

        return purchaseOrderRepository.findById(id)
                .orElseThrow(() ->
                        new PurchaseOrderNotFoundException(
                                "Purchase order not found with ID: " + id
                        ));
    }

    private PurchaseOrderResponse mapToResponse(PurchaseOrder order) {

        List<PurchaseOrderItemResponse> itemResponses =
                purchaseOrderItemRepository.findByPurchaseOrderId(order.getId())
                        .stream()
                        .map(item -> new PurchaseOrderItemResponse(
                                item.getId(),
                                item.getProductId(),
                                item.getQuantity(),
                                item.getReceivedQuantity(),
                                item.getUnitPrice(),
                                item.getSubtotal()
                        ))
                        .toList();

        return new PurchaseOrderResponse(
                order.getId(),
                order.getPurchaseOrderNumber(),
                order.getSupplierId(),
                order.getWarehouseId(),
                order.getTotalAmount(),
                order.getOrderDate(),
                order.getExpectedDeliveryDate(),
                order.getStatus(),
                order.getNotes(),
                itemResponses,
                order.getCreatedAt(),
                order.getUpdatedAt()
        );
    }
}