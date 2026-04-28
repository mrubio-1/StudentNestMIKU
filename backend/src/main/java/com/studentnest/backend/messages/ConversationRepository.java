package com.studentnest.backend.messages;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConversationRepository extends JpaRepository<Conversation, Long>
{
    List<Conversation> findByParticipantUidOrderByUpdatedAtDesc(String participantUid);

    Optional<Conversation> findByParticipantUidAndListingId(String participantUid, String listingId);
}
