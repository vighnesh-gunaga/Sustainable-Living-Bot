package com.ecolife.ecolife_backend.dto;

import java.time.LocalDateTime;

public record ConversationSummaryResponse(
    Long id,
    String title,
    boolean pinned,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {}
