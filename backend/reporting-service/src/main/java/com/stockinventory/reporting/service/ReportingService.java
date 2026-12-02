
package com.stockinventory.reporting.service;

import com.stockinventory.reporting.dto.request.ReportRequest;
import com.stockinventory.reporting.dto.response.InventoryReportResponse;
import com.stockinventory.reporting.dto.response.LowStockReportResponse;
import com.stockinventory.reporting.dto.response.OrderReportResponse;
import com.stockinventory.reporting.dto.response.ProductReportResponse;
import com.stockinventory.reporting.dto.response.ProcurementReportResponse;
import com.stockinventory.reporting.dto.response.SupplierReportResponse;

import java.util.List;

public interface ReportingService {

    List<ProductReportResponse> getProductReport();

    List<InventoryReportResponse> getInventoryReport(ReportRequest request);

    List<LowStockReportResponse> getLowStockReport(Long warehouseId);

    List<SupplierReportResponse> getSupplierReport();

    List<ProcurementReportResponse> getProcurementReport();

    List<OrderReportResponse> getOrderReport();
}
