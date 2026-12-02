package com.stockinventory.reporting.controller;
import org.springframework.web.bind.annotation.*; import java.util.Map;
@RestController @RequestMapping("/api/reports")
public class ReportingController {
 @GetMapping("/health-summary") public Map<String,Object> summary(){return Map.of("service","reporting-service","status","running","note","Reporting aggregation endpoint scaffold; connect service-to-service data queries next.");}
}
