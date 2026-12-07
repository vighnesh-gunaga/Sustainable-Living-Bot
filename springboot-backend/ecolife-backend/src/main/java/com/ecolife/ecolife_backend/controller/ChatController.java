
package com.ecolife.ecolife_backend.controller;

import com.ecolife.ecolife_backend.service.ChatService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public Map<String, String> chat(
            @RequestBody Map<String, String> request) {

        String message = request.get("message");
        String sessionId = request.get("session_id");

        String response = chatService.getResponse(
                message,
                sessionId
        );

        return Map.of("response", response);
    }
}
