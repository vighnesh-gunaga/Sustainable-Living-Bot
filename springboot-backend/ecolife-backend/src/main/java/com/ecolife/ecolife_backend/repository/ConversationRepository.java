
package com.ecolife.ecolife_backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecolife.ecolife_backend.entity.Conversation;

public interface ConversationRepository
        extends JpaRepository<Conversation, Long> {

    List<Conversation> findAllByUser_IdOrderByUpdatedAtDesc(Long userId);

    Optional<Conversation> findByIdAndUser_Id(Long id, Long userId);
}
