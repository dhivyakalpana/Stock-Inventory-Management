package com.stockinventory.procurement.exception;

public class InvalidPurchaseOrderException extends RuntimeException {

    public InvalidPurchaseOrderException(String message) {
        super(message);
    }
}