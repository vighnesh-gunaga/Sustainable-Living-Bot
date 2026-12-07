
package com.ecolife.ecolife_backend.controller;

import com.ecolife.ecolife_backend.dto.AuthResponse;
import com.ecolife.ecolife_backend.dto.LoginRequest;
import com.ecolife.ecolife_backend.dto.LoginResponse;
import com.ecolife.ecolife_backend.dto.RegisterRequest;
import com.ecolife.ecolife_backend.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(
            @Valid @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request) {

        return authService.login(request);
    }

    @GetMapping("/me")
    public Map<String, Object> currentUser(
            @AuthenticationPrincipal Jwt jwt) {

        return Map.of(
            "userId", jwt.getClaim("userId"),
            "name", jwt.getClaim("name"),
            "email", jwt.getSubject()
        );
    }
}
