
package com.stockinventory.supplier.service;

import com.stockinventory.supplier.dto.request.SupplierRequest;
import com.stockinventory.supplier.dto.request.SupplierUpdateRequest;
import com.stockinventory.supplier.dto.response.SupplierResponse;
import com.stockinventory.supplier.entity.Supplier;
import com.stockinventory.supplier.enums.SupplierStatus;
import com.stockinventory.supplier.exception.DuplicateSupplierException;
import com.stockinventory.supplier.exception.SupplierNotFoundException;
import com.stockinventory.supplier.repository.SupplierRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class SupplierServiceImpl implements SupplierService {

    private final SupplierRepository supplierRepository;

    public SupplierServiceImpl(SupplierRepository supplierRepository) {
        this.supplierRepository = supplierRepository;
    }

    @Override
    public SupplierResponse createSupplier(SupplierRequest request) {

        if (supplierRepository.existsBySupplierCode(request.supplierCode())) {
            throw new DuplicateSupplierException(
                    "Supplier code already exists: " + request.supplierCode()
            );
        }

        if (supplierRepository.existsByEmail(request.email())) {
            throw new DuplicateSupplierException(
                    "Supplier email already exists: " + request.email()
            );
        }

        Supplier supplier = new Supplier();

        supplier.setSupplierName(request.supplierName());
        supplier.setSupplierCode(request.supplierCode());
        supplier.setEmail(request.email());
        supplier.setPhoneNumber(request.phoneNumber());
        supplier.setAddress(request.address());
        supplier.setCity(request.city());
        supplier.setState(request.state());
        supplier.setCountry(request.country());
        supplier.setPostalCode(request.postalCode());
        supplier.setContactPerson(request.contactPerson());
        supplier.setStatus(SupplierStatus.ACTIVE);

        Supplier savedSupplier = supplierRepository.save(supplier);

        return mapToResponse(savedSupplier);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SupplierResponse> getAllSuppliers() {
        return supplierRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public SupplierResponse getSupplierById(Long id) {
        return mapToResponse(findSupplierById(id));
    }

    @Override
    @Transactional(readOnly = true)
    public SupplierResponse getSupplierByCode(String supplierCode) {

        Supplier supplier = supplierRepository.findBySupplierCode(supplierCode)
                .orElseThrow(() -> new SupplierNotFoundException(
                        "Supplier not found with code: " + supplierCode
                ));

        return mapToResponse(supplier);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SupplierResponse> getSuppliersByStatus(SupplierStatus status) {
        return supplierRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<SupplierResponse> getSuppliersByCity(String city) {
        return supplierRepository.findByCityIgnoreCase(city)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<SupplierResponse> searchSuppliers(String keyword) {
        return supplierRepository
                .findBySupplierNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrSupplierCodeContainingIgnoreCase(
                        keyword, keyword, keyword
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public SupplierResponse updateSupplier(
            Long id,
            SupplierUpdateRequest request) {

        Supplier supplier = findSupplierById(id);

        if (request.supplierName() != null) {
            supplier.setSupplierName(request.supplierName());
        }

        if (request.email() != null && !request.email().equals(supplier.getEmail())) {
            if (supplierRepository.existsByEmail(request.email())) {
                throw new DuplicateSupplierException(
                        "Supplier email already exists: " + request.email()
                );
            }
            supplier.setEmail(request.email());
        }

        if (request.phoneNumber() != null) {
            supplier.setPhoneNumber(request.phoneNumber());
        }

        if (request.address() != null) {
            supplier.setAddress(request.address());
        }

        if (request.city() != null) {
            supplier.setCity(request.city());
        }

        if (request.state() != null) {
            supplier.setState(request.state());
        }

        if (request.country() != null) {
            supplier.setCountry(request.country());
        }

        if (request.postalCode() != null) {
            supplier.setPostalCode(request.postalCode());
        }

        if (request.contactPerson() != null) {
            supplier.setContactPerson(request.contactPerson());
        }

        Supplier updatedSupplier = supplierRepository.save(supplier);

        return mapToResponse(updatedSupplier);
    }

    @Override
    public SupplierResponse updateSupplierStatus(Long id, SupplierStatus status) {

        Supplier supplier = findSupplierById(id);
        supplier.setStatus(status);

        Supplier updatedSupplier = supplierRepository.save(supplier);

        return mapToResponse(updatedSupplier);
    }

    @Override
    public void deleteSupplier(Long id) {
        Supplier supplier = findSupplierById(id);
        supplierRepository.delete(supplier);
    }

    private Supplier findSupplierById(Long id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new SupplierNotFoundException(
                        "Supplier not found with id: " + id
                ));
    }

    private SupplierResponse mapToResponse(Supplier supplier) {
        return new SupplierResponse(
                supplier.getId(),
                supplier.getSupplierName(),
                supplier.getSupplierCode(),
                supplier.getEmail(),
                supplier.getPhoneNumber(),
                supplier.getAddress(),
                supplier.getCity(),
                supplier.getState(),
                supplier.getCountry(),
                supplier.getPostalCode(),
                supplier.getContactPerson(),
                supplier.getStatus(),
                supplier.getCreatedAt(),
                supplier.getUpdatedAt()
        );
    }
}
