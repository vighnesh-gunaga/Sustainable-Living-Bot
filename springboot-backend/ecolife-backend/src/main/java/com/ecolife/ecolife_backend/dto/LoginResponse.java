
package com.ecolife.ecolife_backend.dto;

public record LoginResponse(
    String accessToken,
    String tokenType,
    long expiresIn
) {}
