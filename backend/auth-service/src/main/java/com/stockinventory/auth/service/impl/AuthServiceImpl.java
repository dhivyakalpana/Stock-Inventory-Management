
package com.stockinventory.auth.service.impl;

import com.stockinventory.auth.dto.request.LoginRequest;
import com.stockinventory.auth.dto.request.RefreshTokenRequest;
import com.stockinventory.auth.dto.request.RegisterRequest;

import com.stockinventory.auth.dto.response.AuthResponse;
import com.stockinventory.auth.dto.response.UserResponse;

import com.stockinventory.auth.entity.RefreshToken;
import com.stockinventory.auth.enums.Role;
import com.stockinventory.auth.entity.User;

import com.stockinventory.auth.exception.InvalidCredentialsException;
import com.stockinventory.auth.exception.ResourceNotFoundException;
import com.stockinventory.auth.exception.UserAlreadyExistsException;

import com.stockinventory.auth.repository.RefreshTokenRepository;
import com.stockinventory.auth.repository.UserRepository;

import com.stockinventory.auth.security.JwtService;
import com.stockinventory.auth.service.AuthService;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Locale;

@Service
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthServiceImpl(
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    // 1. Register user
    @Override
    public AuthResponse register(RegisterRequest request) {

        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmail(email)) {
            throw new UserAlreadyExistsException(
                    "User already exists with email: " + email
            );
        }

        User user = new User();

        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPassword(
                passwordEncoder.encode(request.password())
        );

        // Public registration always creates STAFF.
        // ADMIN and MANAGER must be assigned through a
        // protected administrative workflow.
        user.setRole(Role.STAFF);
        user.setEnabled(true);

        User savedUser = userRepository.save(user);

        return createAuthResponse(savedUser);
    }

    // 2. Login user
    @Override
    public AuthResponse login(LoginRequest request) {

        String email = normalizeEmail(request.email());

        try {

            Authentication authentication =
                    authenticationManager.authenticate(
                            UsernamePasswordAuthenticationToken
                                    .unauthenticated(
                                            email,
                                            request.password()
                                    )
                    );

            if (!authentication.isAuthenticated()) {
                throw new InvalidCredentialsException(
                        "Invalid email or password"
                );
            }

        } catch (BadCredentialsException exception) {

            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found"
                        )
                );

        return createAuthResponse(user);
    }

    // 3. Refresh access token
    @Override
    public AuthResponse refreshToken(
            RefreshTokenRequest request) {

        String tokenHash =
                jwtService.hashToken(request.refreshToken());

        RefreshToken storedToken =
                refreshTokenRepository.findByTokenHash(tokenHash)
                        .orElseThrow(() ->
                                new InvalidCredentialsException(
                                        "Invalid refresh token"
                                )
                        );

        if (storedToken.isRevoked()) {
            throw new InvalidCredentialsException(
                    "Refresh token has been revoked"
            );
        }

        if (storedToken.getExpiryDate().isBefore(Instant.now())) {
            throw new InvalidCredentialsException(
                    "Refresh token has expired"
            );
        }

        User user = storedToken.getUser();

        if (!user.isEnabled()) {
            throw new InvalidCredentialsException(
                    "User account is disabled"
            );
        }

        // Revoke the old refresh token
        storedToken.setRevoked(true);
        refreshTokenRepository.save(storedToken);

        // Generate and store a new token pair
        return createAuthResponse(user);
    }

    // 4. Get current user profile
    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(String email) {

        User user = userRepository.findByEmail(
                        normalizeEmail(email)
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with email: " + email
                        )
                );

        return mapToUserResponse(user);
    }

    // Generate access token and refresh token
    private AuthResponse createAuthResponse(User user) {

        String accessToken =
                jwtService.generateAccessToken(user);

        String refreshToken =
                jwtService.generateRefreshToken();

        RefreshToken refreshTokenEntity =
                new RefreshToken();

        refreshTokenEntity.setTokenHash(
                jwtService.hashToken(refreshToken)
        );

        refreshTokenEntity.setUser(user);

        refreshTokenEntity.setExpiryDate(
                Instant.now().plusSeconds(
                        jwtService.getRefreshTokenValiditySeconds()
                )
        );

        refreshTokenEntity.setRevoked(false);

        refreshTokenRepository.save(refreshTokenEntity);

        UserResponse userResponse =
                mapToUserResponse(user);

        return new AuthResponse(
                accessToken,
                refreshToken,
                "Bearer",
                jwtService.getAccessTokenValiditySeconds(),
                userResponse
        );
    }

    // Convert entity to response DTO
    private UserResponse mapToUserResponse(User user) {

        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }

    // Normalize email before database operations
    private String normalizeEmail(String email) {

        return email.trim().toLowerCase(Locale.ROOT);
    }
}
