package com.studentnest.backend.messages;

import com.studentnest.backend.auth.CurrentUserService;
import com.studentnest.backend.auth.UserIdentity;
import com.studentnest.backend.listings.Listing;
import com.studentnest.backend.listings.ListingRepository;
import com.studentnest.backend.users.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.List;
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
    @Transactional(readOnly = true)
    public List<ConversationResponse> getConversations(HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        return conversationRepository.findByParticipantUidOrderByUpdatedAtDesc(identity.uid())
                .stream()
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

        Conversation conversation = conversationRepository
                .findByParticipantUidAndListingId(identity.uid(), createRequest.listingId())
                .orElseGet(() -> buildConversation(createRequest.listingId(), identity));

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

        if (!identity.uid().equals(conversation.getParticipantUid()))
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot post to this conversation.");
        }

        Message message = new Message();
        message.setSenderUid(identity.uid());
        message.setBody(messageRequest.body());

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

    private Conversation buildConversation(String listingId, UserIdentity identity)
    {
        Listing listing = lookupListing(listingId);
        Conversation conversation = new Conversation();
        conversation.setParticipantUid(identity.uid());
        conversation.setListingId(listingId);
        conversation.setListingTitle(listing.getTitle());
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
        List<MessageResponse> messages = conversation.getMessages()
                .stream()
                .sorted(Comparator.comparing(Message::getCreatedAt, Comparator.nullsFirst(Comparator.naturalOrder())))
                .map(message -> toMessageResponse(message, identity))
                .toList();

        return new ConversationResponse(
                String.valueOf(conversation.getId()),
                conversation.getListingId(),
                conversation.getContactName(),
                conversation.getContactInitials(),
                conversation.getContactColor(),
                conversation.getListingTitle(),
                conversation.getLastMessage(),
                messages.isEmpty() ? "Just now" : MESSAGE_TIME_FORMATTER.format(
                        conversation.getUpdatedAt() == null
                                ? messages.get(messages.size() - 1).createdAt()
                                : conversation.getUpdatedAt()
                ),
                conversation.getUnread() == null ? 0 : conversation.getUnread(),
                messages
        );
    }

    private MessageResponse toMessageResponse(Message message, UserIdentity identity)
    {
        return new MessageResponse(
                String.valueOf(message.getId()),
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

    public record SendMessageRequest(String body, List<AttachmentRequest> attachments)
    {
        public SendMessageRequest
        {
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
