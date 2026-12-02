
package com.stockinventory.reporting.dto.request;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;

public record ReportRequest(

        LocalDate startDate,

        LocalDate endDate,

        @Positive(message = "Warehouse ID must be positive")
        Long warehouseId

) {

    @AssertTrue(message = "Start date cannot be after end date")
    public boolean isDateRangeValid() {

        return startDate == null
                || endDate == null
                || !startDate.isAfter(endDate);
    }
}
