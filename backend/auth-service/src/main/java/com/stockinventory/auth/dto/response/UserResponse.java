
package com.stockinventory.auth.dto.response;

import com.stockinventory.auth.enums.Role;

public record UserResponse(

        Long id,
        String fullName,
        String email,
        Role role

) {
}
