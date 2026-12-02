package com.stockinventory.supplier.service;

import com.stockinventory.supplier.dto.request.SupplierRequest;
import com.stockinventory.supplier.dto.request.SupplierUpdateRequest;
import com.stockinventory.supplier.dto.response.SupplierResponse;
import com.stockinventory.supplier.enums.SupplierStatus;

import java.util.List;

public interface SupplierService {

 SupplierResponse createSupplier(SupplierRequest request);

 List<SupplierResponse> getAllSuppliers();

 SupplierResponse getSupplierById(Long id);

 SupplierResponse getSupplierByCode(String supplierCode);

 List<SupplierResponse> getSuppliersByStatus(SupplierStatus status);

 List<SupplierResponse> getSuppliersByCity(String city);

 List<SupplierResponse> searchSuppliers(String keyword);

 SupplierResponse updateSupplier(Long id, SupplierUpdateRequest request);

 SupplierResponse updateSupplierStatus(Long id, SupplierStatus status);

 void deleteSupplier(Long id);
}