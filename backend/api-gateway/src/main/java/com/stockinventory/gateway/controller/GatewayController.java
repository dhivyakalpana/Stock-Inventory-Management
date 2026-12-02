package com.stockinventory.gateway.controller;

import com.stockinventory.gateway.dto.GatewayResponse;
import com.stockinventory.gateway.service.GatewayService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/gateway")
public class GatewayController {

    private final GatewayService gatewayService;

    public GatewayController(GatewayService gatewayService) {
        this.gatewayService = gatewayService;
    }

    @GetMapping("/status")
    public ResponseEntity<GatewayResponse> getGatewayStatus() {

        GatewayResponse response =
                gatewayService.getGatewayStatus();

        return ResponseEntity.ok(response);
    }
}