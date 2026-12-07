
package com.ecolife.ecolife_backend.dto;

public record AuthResponse(
    Long id,
    String name,
    String email,
    String message
) {}
