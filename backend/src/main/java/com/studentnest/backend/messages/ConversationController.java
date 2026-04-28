package com.studentnest.backend.messages;

import com.studentnest.backend.auth.CurrentUserService;
import com.studentnest.backend.auth.UserIdentity;
import com.studentnest.backend.listings.Listing;
import com.studentnest.backend.listings.ListingRepository;
import com.studentnest.backend.users.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController
{
    private static final DateTimeFormatter MESSAGE_TIME_FORMATTER =
            DateTimeFormatter.ofPattern("h:mm a").withZone(ZoneId.systemDefault());

    private final ConversationRepository conversationRepository;
    private final CurrentUserService currentUserService;
    private final ListingRepository listingRepository;
    private final UserService userService;

    public ConversationController(
            ConversationRepository conversationRepository,
            CurrentUserService currentUserService,
            ListingRepository listingRepository,
            UserService userService
    ) {
        this.conversationRepository = conversationRepository;
        this.currentUserService = currentUserService;
        this.listingRepository = listingRepository;
        this.userService = userService;
    }

    @GetMapping
    @Transactional
    public List<ConversationResponse> getConversations(HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        List<Conversation> conversations = new ArrayList<>(
                conversationRepository.findByParticipantUidOrContactUidOrderByUpdatedAtDesc(
                        identity.uid(),
                        identity.uid()
                )
        );
        Set<Long> conversationIds = new HashSet<>();
        conversations.forEach(conversation -> conversationIds.add(conversation.getId()));

        for (Conversation conversation : conversationRepository.findByContactUidIsNull())
        {
            if (
                    !conversationIds.contains(conversation.getId())
                            && syncLegacyOwnerConversation(conversation, identity)
            ) {
                conversations.add(conversationRepository.save(conversation));
                conversationIds.add(conversation.getId());
            }
        }

        return conversations.stream()
                .sorted(Comparator.comparing(
                        Conversation::getUpdatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())
                ))
                .map(conversation -> toResponse(conversation, identity))
                .toList();
    }

    @PostMapping
    @Transactional
    public ConversationResponse createConversation(
            @RequestBody CreateConversationRequest createRequest,
            HttpServletRequest request
    ) {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        if (createRequest.listingId() == null || createRequest.listingId().isBlank())
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "listingId is required.");
        }

        Listing listing = lookupListing(createRequest.listingId());

        if (identity.uid().equals(listing.getOwnerUid()))
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot message your own listing.");
        }

        Conversation conversation = findExistingConversation(createRequest.listingId(), listing, identity)
                .orElseGet(() -> buildConversation(listing, createRequest.listingId(), identity));

        syncConversationParticipants(conversation, listing, identity);

        return toResponse(conversationRepository.save(conversation), identity);
    }

    @PostMapping("/{conversationId}/messages")
    @Transactional
    public ConversationResponse sendMessage(
            @PathVariable Long conversationId,
            @RequestBody SendMessageRequest messageRequest,
            HttpServletRequest request
    ) {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Conversation not found."));

        if (!identity.uid().equals(conversation.getParticipantUid())
                && !identity.uid().equals(conversation.getContactUid()))
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot post to this conversation.");
        }

        if (messageRequest.body().isBlank() && messageRequest.attachments().isEmpty())
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Message body or attachment is required.");
        }

        String clientMessageId = clean(messageRequest.clientMessageId());

        if (clientMessageId != null && conversation.getMessages()
                .stream()
                .anyMatch(message -> identity.uid().equals(message.getSenderUid())
                        && clientMessageId.equals(message.getClientMessageId())))
        {
            return toResponse(conversation, identity);
        }

        Message message = new Message();
        message.setSenderUid(identity.uid());
        message.setBody(messageRequest.body());
        message.setClientMessageId(clientMessageId);

        for (AttachmentRequest attachmentRequest : messageRequest.attachments())
        {
            MessageAttachment attachment = new MessageAttachment();
            attachment.setName(attachmentRequest.name());
            attachment.setType(attachmentRequest.type());
            attachment.setSize(attachmentRequest.size());
            attachment.setUrl(attachmentRequest.url());
            message.addAttachment(attachment);
        }

        conversation.addMessage(message);
        conversation.setLastMessage(buildLastMessage(messageRequest));
        conversation.setUnread(0);

        return toResponse(conversationRepository.save(conversation), identity);
    }

    private java.util.Optional<Conversation> findExistingConversation(
            String listingId,
            Listing listing,
            UserIdentity identity
    ) {
        if (listing.getOwnerUid() == null || listing.getOwnerUid().isBlank())
        {
            return conversationRepository.findByParticipantUidAndListingId(identity.uid(), listingId);
        }

        return conversationRepository.findByListingIdAndParticipantUidAndContactUid(
                listingId,
                identity.uid(),
                listing.getOwnerUid()
        ).or(() -> conversationRepository.findByParticipantUidAndListingId(identity.uid(), listingId));
    }

    private Conversation buildConversation(Listing listing, String listingId, UserIdentity identity)
    {
        Conversation conversation = new Conversation();
        conversation.setParticipantUid(identity.uid());
        conversation.setParticipantName(displayName(identity));
        conversation.setParticipantInitials(initials(conversation.getParticipantName()));
        conversation.setParticipantColor("bg-amber-100 text-amber-700");
        conversation.setListingId(listingId);
        conversation.setListingTitle(listing.getTitle());
        conversation.setContactUid(listing.getOwnerUid());
        conversation.setContactName(
                listing.getOwnerName() == null || listing.getOwnerName().isBlank()
                        ? "Listing contact"
                        : listing.getOwnerName()
        );
        conversation.setContactInitials(initials(conversation.getContactName()));
        conversation.setContactColor("bg-purple-200 text-purple-700");
        conversation.setLastMessage("Start the conversation.");
        conversation.setUnread(0);

        return conversation;
    }

    private void syncConversationParticipants(
            Conversation conversation,
            Listing listing,
            UserIdentity identity
    ) {
        if (conversation.getParticipantName() == null || conversation.getParticipantName().isBlank())
        {
            conversation.setParticipantName(displayName(identity));
        }

        if (conversation.getParticipantInitials() == null || conversation.getParticipantInitials().isBlank())
        {
            conversation.setParticipantInitials(initials(conversation.getParticipantName()));
        }

        if (conversation.getParticipantColor() == null || conversation.getParticipantColor().isBlank())
        {
            conversation.setParticipantColor("bg-amber-100 text-amber-700");
        }

        if (conversation.getContactUid() == null || conversation.getContactUid().isBlank())
        {
            conversation.setContactUid(listing.getOwnerUid());
        }
    }

    private boolean syncLegacyOwnerConversation(Conversation conversation, UserIdentity identity)
    {
        if (conversation.getListingId() == null || conversation.getListingId().isBlank())
        {
            return false;
        }

        Listing listing;

        try
        {
            listing = lookupListing(conversation.getListingId());
        }
        catch (ResponseStatusException error)
        {
            return false;
        }

        if (!identity.uid().equals(listing.getOwnerUid()))
        {
            return false;
        }

        conversation.setContactUid(identity.uid());

        if (conversation.getContactName() == null || conversation.getContactName().isBlank())
        {
            conversation.setContactName(fallback(listing.getOwnerName(), "Listing contact"));
        }

        if (conversation.getContactInitials() == null || conversation.getContactInitials().isBlank())
        {
            conversation.setContactInitials(initials(conversation.getContactName()));
        }

        if (conversation.getParticipantName() == null || conversation.getParticipantName().isBlank())
        {
            conversation.setParticipantName("LSU Student");
        }

        if (conversation.getParticipantInitials() == null || conversation.getParticipantInitials().isBlank())
        {
            conversation.setParticipantInitials(initials(conversation.getParticipantName()));
        }

        if (conversation.getParticipantColor() == null || conversation.getParticipantColor().isBlank())
        {
            conversation.setParticipantColor("bg-amber-100 text-amber-700");
        }

        return true;
    }

    private Listing lookupListing(String listingId)
    {
        try
        {
            return listingRepository.findById(Long.valueOf(listingId))
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found."));
        }
        catch (NumberFormatException error)
        {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "listingId must be a listing database id.");
        }
    }

    private ConversationResponse toResponse(Conversation conversation, UserIdentity identity)
    {
        boolean viewingAsParticipant = identity.uid().equals(conversation.getParticipantUid());
        String displayName = viewingAsParticipant
                ? fallback(conversation.getContactName(), "Listing contact")
                : fallback(conversation.getParticipantName(), "LSU Student");
        String displayInitials = viewingAsParticipant
                ? fallback(conversation.getContactInitials(), initials(displayName))
                : fallback(conversation.getParticipantInitials(), initials(displayName));
        String displayColor = viewingAsParticipant
                ? fallback(conversation.getContactColor(), "bg-purple-200 text-purple-700")
                : fallback(conversation.getParticipantColor(), "bg-amber-100 text-amber-700");
        List<MessageResponse> messages = conversation.getMessages()
                .stream()
                .sorted(Comparator.comparing(Message::getCreatedAt, Comparator.nullsFirst(Comparator.naturalOrder())))
                .map(message -> toMessageResponse(message, identity))
                .toList();

        return new ConversationResponse(
                String.valueOf(conversation.getId()),
                conversation.getListingId(),
                displayName,
                displayInitials,
                displayColor,
                conversation.getListingTitle(),
                conversation.getLastMessage(),
                messages.isEmpty() ? "Just now" : MESSAGE_TIME_FORMATTER.format(
                        conversation.getUpdatedAt() == null
                                ? messages.get(messages.size() - 1).createdAt()
                                : conversation.getUpdatedAt()
                ),
                unreadCountFor(conversation, identity),
                messages
        );
    }

    private MessageResponse toMessageResponse(Message message, UserIdentity identity)
    {
        return new MessageResponse(
                String.valueOf(message.getId()),
                message.getClientMessageId(),
                identity.uid().equals(message.getSenderUid()) ? "me" : "them",
                message.getBody(),
                message.getCreatedAt() == null ? "Just now" : MESSAGE_TIME_FORMATTER.format(message.getCreatedAt()),
                message.getCreatedAt(),
                message.getAttachments()
                        .stream()
                        .map(attachment -> new AttachmentResponse(
                                String.valueOf(attachment.getId()),
                                attachment.getName(),
                                attachment.getType(),
                                attachment.getSize(),
                                attachment.getUrl()
                        ))
                        .toList()
        );
    }

    private String buildLastMessage(SendMessageRequest messageRequest)
    {
        if (messageRequest.body() != null && !messageRequest.body().isBlank())
        {
            return messageRequest.body();
        }

        int attachmentCount = messageRequest.attachments().size();
        return attachmentCount == 1
                ? "Sent " + messageRequest.attachments().get(0).name()
                : "Sent " + attachmentCount + " files";
    }

    private int unreadCountFor(Conversation conversation, UserIdentity identity)
    {
        return conversation.getMessages()
                .stream()
                .max(Comparator.comparing(Message::getCreatedAt, Comparator.nullsFirst(Comparator.naturalOrder())))
                .filter(message -> !identity.uid().equals(message.getSenderUid()))
                .map(message -> 1)
                .orElse(0);
    }

    private String displayName(UserIdentity identity)
    {
        if (identity.displayName() != null && !identity.displayName().isBlank())
        {
            return identity.displayName();
        }

        return identity.email().split("@")[0];
    }

    private String fallback(String value, String fallback)
    {
        return value == null || value.isBlank() ? fallback : value;
    }

    private String clean(String value)
    {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String initials(String value)
    {
        if (value == null || value.isBlank())
        {
            return "LC";
        }

        StringBuilder builder = new StringBuilder();
        for (String part : value.trim().split("\\s+"))
        {
            builder.append(part.charAt(0));

            if (builder.length() == 2)
            {
                break;
            }
        }

        return builder.toString().toUpperCase();
    }

    public record CreateConversationRequest(String listingId)
    {
    }

    public record SendMessageRequest(String body, List<AttachmentRequest> attachments, String clientMessageId)
    {
        public SendMessageRequest
        {
            body = body == null ? "" : body.trim();
            attachments = attachments == null ? List.of() : attachments;
        }
    }

    public record AttachmentRequest(String name, String type, Long size, String url)
    {
    }

    public record ConversationResponse(
            String id,
            String listingId,
            String name,
            String initials,
            String color,
            String listing,
            String lastMessage,
            String time,
            int unread,
            List<MessageResponse> messages
    ) {
    }

    public record MessageResponse(
            String id,
            String clientMessageId,
            String from,
            String text,
            String time,
            java.time.Instant createdAt,
            List<AttachmentResponse> attachments
    ) {
    }

    public record AttachmentResponse(
            String id,
            String name,
            String type,
            Long size,
            String url
    ) {
    }
}
