

package com.stockinventory.auth.security;

import com.stockinventory.auth.entity.User;

import com.nimbusds.jose.JWSAlgorithm;
import com.nimbusds.jose.JWSHeader;
import com.nimbusds.jose.crypto.RSASSASigner;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.security.interfaces.RSAPrivateKey;
import java.security.spec.PKCS8EncodedKeySpec;
import java.time.Instant;
import java.util.Base64;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service
public class JwtService {

    @Value("${app.jwt.private-key-location}")
    private Resource privateKeyResource;

    @Value("${app.jwt.issuer}")
    private String issuer;

    @Value("${app.jwt.access-token-expiration}")
    private long accessTokenValidity;

    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenValidity;

    private final SecureRandom secureRandom = new SecureRandom();

    // Generate JWT access token
    public String generateAccessToken(User user) {

        try {
            Instant now = Instant.now();

            JWTClaimsSet claims = new JWTClaimsSet.Builder()
                    .issuer(issuer)
                    .subject(user.getEmail())
                    .issueTime(Date.from(now))
                    .expirationTime(
                            Date.from(now.plusSeconds(accessTokenValidity))
                    )
                    .jwtID(UUID.randomUUID().toString())
                    .claim("userId", user.getId())
                    .claim(
                            "roles",
                            List.of("ROLE_" + user.getRole().name())
                    )
                    .build();

            JWSHeader header = new JWSHeader.Builder(JWSAlgorithm.RS256)
                    .keyID("stock-inventory-auth-key")
                    .build();

            SignedJWT signedJWT = new SignedJWT(header, claims);

            signedJWT.sign(new RSASSASigner(loadPrivateKey()));

            return signedJWT.serialize();

        } catch (Exception exception) {
            throw new IllegalStateException(
                    "Unable to generate access token",
                    exception
            );
        }
    }

    // Generate a cryptographically secure refresh token
    public String generateRefreshToken() {

        byte[] randomBytes = new byte[64];

        secureRandom.nextBytes(randomBytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);
    }

    // Hash refresh token before database storage
    public String hashToken(String token) {

        try {
            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    token.getBytes(StandardCharsets.UTF_8)
            );

            return Base64.getEncoder()
                    .encodeToString(hash);

        } catch (Exception exception) {
            throw new IllegalStateException(
                    "Unable to hash refresh token",
                    exception
            );
        }
    }

    public long getAccessTokenValiditySeconds() {
        return accessTokenValidity;
    }

    public long getRefreshTokenValiditySeconds() {
        return refreshTokenValidity;
    }

    // Load RSA private key from PEM resource
    private RSAPrivateKey loadPrivateKey() throws Exception {

        try (InputStream inputStream =
                     privateKeyResource.getInputStream()) {

            String key = new String(
                    inputStream.readAllBytes(),
                    StandardCharsets.UTF_8
            );

            key = key
                    .replace("-----BEGIN PRIVATE KEY-----", "")
                    .replace("-----END PRIVATE KEY-----", "")
                    .replaceAll("\\s", "");

            byte[] decodedKey =
                    Base64.getDecoder().decode(key);

            PKCS8EncodedKeySpec keySpec =
                    new PKCS8EncodedKeySpec(decodedKey);

            KeyFactory keyFactory =
                    KeyFactory.getInstance("RSA");

            return (RSAPrivateKey)
                    keyFactory.generatePrivate(keySpec);
        }
    }
}
