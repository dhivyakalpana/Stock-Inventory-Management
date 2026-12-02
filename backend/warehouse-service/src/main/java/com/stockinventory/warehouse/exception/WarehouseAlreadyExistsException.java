
package com.stockinventory.warehouse.exception;

public class WarehouseAlreadyExistsException extends RuntimeException {

    public WarehouseAlreadyExistsException(String message) {
        super(message);
    }
}
