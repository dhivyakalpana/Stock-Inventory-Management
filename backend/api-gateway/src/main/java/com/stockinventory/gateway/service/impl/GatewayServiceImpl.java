package com.stockinventory.gateway.service.impl;

import com.stockinventory.gateway.dto.GatewayResponse;
import com.stockinventory.gateway.service.GatewayService;

import org.springframework.stereotype.Service;

@Service
public class GatewayServiceImpl implements GatewayService {

    @Override
    public GatewayResponse getGatewayStatus() {

        return new GatewayResponse(
                "Stock Inventory API Gateway",
                "UP",
                "API Gateway is running successfully"
        );
    }
}