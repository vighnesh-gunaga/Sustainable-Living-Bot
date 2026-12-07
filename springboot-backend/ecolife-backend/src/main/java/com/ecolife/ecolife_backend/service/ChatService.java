package com.ecolife.ecolife_backend.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ChatService {

    private final RestTemplate restTemplate;

    public ChatService() {
        this.restTemplate = new RestTemplate();
    }

    // Existing method retained for backward compatibility
    public String getResponse(String message, String sessionId) {

        Map<String, Object> request = Map.of(
                "message", message,
                "session_id", sessionId
        );

        return callPythonService(request);
    }

    // New method supporting database-backed conversation history
    public String getResponse(
            String message,
            String sessionId,
            List<Map<String, String>> history) {

        Map<String, Object> request = Map.of(
                "message", message,
                "session_id", sessionId,
                "history", history
        );

        return callPythonService(request);
    }

    private String callPythonService(Map<String, Object> request) {

        Map<?, ?> response = restTemplate.postForObject(
                "http://localhost:8000/chat",
                request,
                Map.class
        );

        if (response == null || response.get("bot_response") == null) {
            throw new IllegalStateException(
                    "Python AI service returned an empty response"
            );
        }

        return response.get("bot_response").toString();
    }
}
