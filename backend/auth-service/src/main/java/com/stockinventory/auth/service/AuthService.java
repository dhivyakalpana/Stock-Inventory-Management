

package com.stockinventory.auth.service;

import com.stockinventory.auth.dto.request.LoginRequest;
import com.stockinventory.auth.dto.request.RefreshTokenRequest;
import com.stockinventory.auth.dto.request.RegisterRequest;

import com.stockinventory.auth.dto.response.AuthResponse;
import com.stockinventory.auth.dto.response.UserResponse;

public interface AuthService {

    // Register a new user
    AuthResponse register(RegisterRequest request);

    // Login an existing user
    AuthResponse login(LoginRequest request);

    // Generate new tokens using refresh token
    AuthResponse refreshToken(RefreshTokenRequest request);

    // Get logged-in user profile
    UserResponse getCurrentUser(String email);
}
