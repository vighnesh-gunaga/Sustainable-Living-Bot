package com.ecolife.ecolife_backend.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.ecolife.ecolife_backend.dto.ConversationDetailResponse;
import com.ecolife.ecolife_backend.dto.ConversationSummaryResponse;
import com.ecolife.ecolife_backend.dto.MessageResponse;
import com.ecolife.ecolife_backend.dto.SendMessageResponse;
import com.ecolife.ecolife_backend.entity.Conversation;
import com.ecolife.ecolife_backend.entity.Message;
import com.ecolife.ecolife_backend.entity.User;
import com.ecolife.ecolife_backend.repository.ConversationRepository;
import com.ecolife.ecolife_backend.repository.MessageRepository;
import com.ecolife.ecolife_backend.repository.UserRepository;

@Service
@Transactional
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final ChatService chatService;

    public ConversationService(
            ConversationRepository conversationRepository,
            MessageRepository messageRepository,
            UserRepository userRepository,
            ChatService chatService) {

        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.chatService = chatService;
    }

    // Create a new conversation and send its first message
    public SendMessageResponse startConversation(
            Long userId,
            String content) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        Conversation conversation = new Conversation();
        conversation.setUser(user);
        conversation.setTitle(createTitle(content));

        conversation = conversationRepository.save(conversation);

        return processMessage(conversation, content);
    }

    // Continue an existing conversation
    public SendMessageResponse sendMessage(
            Long conversationId,
            Long userId,
            String content) {

        Conversation conversation = findOwnedConversation(
                conversationId,
                userId
        );

        return processMessage(conversation, content);
    }

    // Retrieve all conversations belonging to a user
    @Transactional(readOnly = true)
    public List<ConversationSummaryResponse> getConversations(
            Long userId) {

        return conversationRepository
                .findAllByUser_IdOrderByUpdatedAtDesc(userId)
                .stream()
                .map(conversation -> new ConversationSummaryResponse(
                        conversation.getId(),
                        conversation.getTitle(),
                        conversation.isPinned(),
                        conversation.getCreatedAt(),
                        conversation.getUpdatedAt()
                ))
                .toList();
    }

    // Retrieve one conversation and its messages
    @Transactional(readOnly = true)
    public ConversationDetailResponse getConversation(
            Long conversationId,
            Long userId) {

        Conversation conversation = findOwnedConversation(
                conversationId,
                userId
        );

        List<MessageResponse> messages = messageRepository
                .findAllByConversation_IdOrderByCreatedAtAsc(
                        conversationId
                )
                .stream()
                .map(this::toMessageResponse)
                .toList();

        return new ConversationDetailResponse(
                conversation.getId(),
                conversation.getTitle(),
                conversation.isPinned(),
                conversation.getCreatedAt(),
                conversation.getUpdatedAt(),
                messages
        );
    }

    // Save the user message, call Python AI, and save its response
    private SendMessageResponse processMessage(
            Conversation conversation,
            String content) {

        List<Message> previousMessages = messageRepository
                .findAllByConversation_IdOrderByCreatedAtAsc(
                        conversation.getId()
                );

        List<Map<String, String>> history = previousMessages
                .stream()
                .map(message -> Map.of(
                        "role", message.getRole(),
                        "content", message.getContent()
                ))
                .toList();

        Message userMessage = new Message();
        userMessage.setConversation(conversation);
        userMessage.setRole("user");
        userMessage.setContent(content);

        userMessage = messageRepository.save(userMessage);

        String assistantContent = chatService.getResponse(
                content,
                conversation.getId().toString(),
                history
        );

        Message assistantMessage = new Message();
        assistantMessage.setConversation(conversation);
        assistantMessage.setRole("assistant");
        assistantMessage.setContent(assistantContent);

        assistantMessage = messageRepository.save(assistantMessage);

        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepository.save(conversation);

        return new SendMessageResponse(
                conversation.getId(),
                conversation.getTitle(),
                toMessageResponse(userMessage),
                toMessageResponse(assistantMessage)
        );
    }

    // Check ownership before allowing access
    private Conversation findOwnedConversation(
            Long conversationId,
            Long userId) {

        return conversationRepository
                .findByIdAndUser_Id(conversationId, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Conversation not found"
                ));
    }

    private MessageResponse toMessageResponse(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getRole(),
                message.getContent(),
                message.getCreatedAt()
        );
    }

    private String createTitle(String content) {
        String title = content.trim();

        if (title.length() > 200) {
            return title.substring(0, 197) + "...";
        }

        return title;
    }
}