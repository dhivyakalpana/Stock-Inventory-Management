package com.stockinventory.gateway.dto;

public record GatewayResponse(
        String applicationName,
        String status,
        String message
) {
}