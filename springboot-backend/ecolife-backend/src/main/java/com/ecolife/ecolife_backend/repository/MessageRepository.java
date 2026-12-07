
package com.ecolife.ecolife_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecolife.ecolife_backend.entity.Message;

public interface MessageRepository
        extends JpaRepository<Message, Long> {

    List<Message> findAllByConversation_IdOrderByCreatedAtAsc(
            Long conversationId
    );
}
