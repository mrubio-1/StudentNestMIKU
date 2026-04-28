package com.studentnest.backend.messages;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "conversations")
public class Conversation
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String participantUid;

    private String contactUid;
    private String participantName;
    private String participantInitials;
    private String participantColor;
    private String listingId;
    private String listingTitle;
    private String contactName;
    private String contactInitials;
    private String contactColor;
    private String lastMessage;
    private Integer unread = 0;
    private Instant createdAt;
    private Instant updatedAt;

    @OneToMany(mappedBy = "conversation", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Message> messages = new ArrayList<>();

    public Long getId()
    {
        return id;
    }

    public String getParticipantUid()
    {
        return participantUid;
    }

    public void setParticipantUid(String participantUid)
    {
        this.participantUid = participantUid;
    }

    public String getContactUid()
    {
        return contactUid;
    }

    public void setContactUid(String contactUid)
    {
        this.contactUid = contactUid;
    }

    public String getParticipantName()
    {
        return participantName;
    }

    public void setParticipantName(String participantName)
    {
        this.participantName = participantName;
    }

    public String getParticipantInitials()
    {
        return participantInitials;
    }

    public void setParticipantInitials(String participantInitials)
    {
        this.participantInitials = participantInitials;
    }

    public String getParticipantColor()
    {
        return participantColor;
    }

    public void setParticipantColor(String participantColor)
    {
        this.participantColor = participantColor;
    }

    public String getListingId()
    {
        return listingId;
    }

    public void setListingId(String listingId)
    {
        this.listingId = listingId;
    }

    public String getListingTitle()
    {
        return listingTitle;
    }

    public void setListingTitle(String listingTitle)
    {
        this.listingTitle = listingTitle;
    }

    public String getContactName()
    {
        return contactName;
    }

    public void setContactName(String contactName)
    {
        this.contactName = contactName;
    }

    public String getContactInitials()
    {
        return contactInitials;
    }

    public void setContactInitials(String contactInitials)
    {
        this.contactInitials = contactInitials;
    }

    public String getContactColor()
    {
        return contactColor;
    }

    public void setContactColor(String contactColor)
    {
        this.contactColor = contactColor;
    }

    public String getLastMessage()
    {
        return lastMessage;
    }

    public void setLastMessage(String lastMessage)
    {
        this.lastMessage = lastMessage;
    }

    public Integer getUnread()
    {
        return unread;
    }

    public void setUnread(Integer unread)
    {
        this.unread = unread;
    }

    public Instant getCreatedAt()
    {
        return createdAt;
    }

    public Instant getUpdatedAt()
    {
        return updatedAt;
    }

    public List<Message> getMessages()
    {
        return messages;
    }

    public void addMessage(Message message)
    {
        messages.add(message);
        message.setConversation(this);
    }

    @PrePersist
    public void onCreate()
    {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    public void onUpdate()
    {
        updatedAt = Instant.now();
    }
}
