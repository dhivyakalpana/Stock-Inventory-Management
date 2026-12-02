
package com.stockinventory.auth.controller;

import com.stockinventory.auth.dto.response.UserResponse;
import com.stockinventory.auth.service.AuthService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final AuthService authService;


    // Get currently logged-in user
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(
            @AuthenticationPrincipal Jwt jwt) {

        String email = jwt.getSubject();

        UserResponse response = authService.getCurrentUser(email);

        return ResponseEntity.ok(response);
    }
}
