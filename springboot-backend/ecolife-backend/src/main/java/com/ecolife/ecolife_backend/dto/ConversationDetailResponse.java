package com.ecolife.ecolife_backend.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ConversationDetailResponse(
    Long id,
    String title,
    boolean pinned,
    LocalDateTime createdAt,
    LocalDateTime updatedAt,
    List<MessageResponse> messages
) {}
