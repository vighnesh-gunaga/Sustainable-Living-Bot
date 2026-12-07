package com.ecolife.ecolife_backend.dto;

public record SendMessageResponse(
    Long conversationId,
    String title,
    MessageResponse userMessage,
    MessageResponse assistantMessage
) {}
