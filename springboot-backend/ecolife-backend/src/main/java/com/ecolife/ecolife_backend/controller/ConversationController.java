package com.ecolife.ecolife_backend.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import com.ecolife.ecolife_backend.dto.ConversationDetailResponse;
import com.ecolife.ecolife_backend.dto.ConversationSummaryResponse;
import com.ecolife.ecolife_backend.dto.SendMessageRequest;
import com.ecolife.ecolife_backend.dto.SendMessageResponse;
import com.ecolife.ecolife_backend.service.ConversationService;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;

    public ConversationController(
            ConversationService conversationService) {
        this.conversationService = conversationService;
    }

    // Start a new conversation
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SendMessageResponse startConversation(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody SendMessageRequest request) {

        Long userId = getUserId(jwt);

        return conversationService.startConversation(
                userId,
                request.content()
        );
    }

    // Get all conversations for the logged-in user
    @GetMapping
    public List<ConversationSummaryResponse> getConversations(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = getUserId(jwt);

        return conversationService.getConversations(userId);
    }

    // Get one conversation with its messages
    @GetMapping("/{conversationId}")
    public ConversationDetailResponse getConversation(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long conversationId) {

        Long userId = getUserId(jwt);

        return conversationService.getConversation(
                conversationId,
                userId
        );
    }

    // Send a message in an existing conversation
    @PostMapping("/{conversationId}/messages")
    public SendMessageResponse sendMessage(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long conversationId,
            @Valid @RequestBody SendMessageRequest request) {

        Long userId = getUserId(jwt);

        return conversationService.sendMessage(
                conversationId,
                userId,
                request.content()
        );
    }

    private Long getUserId(Jwt jwt) {

        Long userId = Long.valueOf(jwt.getClaim("userId").toString());

        if (userId == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User ID is missing from authentication token"
            );
        }

        return userId;
    }
}