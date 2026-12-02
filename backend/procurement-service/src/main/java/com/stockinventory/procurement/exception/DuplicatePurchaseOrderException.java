package com.stockinventory.procurement.exception;

public class DuplicatePurchaseOrderException extends RuntimeException {

    public DuplicatePurchaseOrderException(String message) {
        super(message);
    }
}