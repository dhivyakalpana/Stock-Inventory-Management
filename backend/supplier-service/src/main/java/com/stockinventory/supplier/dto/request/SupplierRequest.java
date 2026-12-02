package com.stockinventory.supplier.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SupplierRequest(

        @NotBlank(message = "Supplier name is required")
        @Size(max = 100, message = "Supplier name cannot exceed 100 characters")
        String supplierName,

        @NotBlank(message = "Supplier code is required")
        @Size(max = 30, message = "Supplier code cannot exceed 30 characters")
        String supplierCode,

        @NotBlank(message = "Email is required")
        @Email(message = "Enter a valid email address")
        @Size(max = 150)
        String email,

        @NotBlank(message = "Phone number is required")
        @Pattern(
                regexp = "^[0-9+()\\-\\s]{7,20}$",
                message = "Enter a valid phone number"
        )
        String phoneNumber,

        @Size(max = 255)
        String address,

        @Size(max = 100)
        String city,

        @Size(max = 100)
        String state,

        @Size(max = 100)
        String country,

        @Size(max = 20)
        String postalCode,

        @Size(max = 100)
        String contactPerson

) {
}