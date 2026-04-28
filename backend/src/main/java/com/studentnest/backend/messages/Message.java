package com.studentnest.backend.messages;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "messages")
public class Message
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JsonIgnore
    private Conversation conversation;

    @Column(nullable = false)
    private String senderUid;

    private String clientMessageId;

    @Column(length = 5000)
    private String body;

    private Instant createdAt;

    @OneToMany(mappedBy = "message", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MessageAttachment> attachments = new ArrayList<>();

    public Long getId()
    {
        return id;
    }

    public Conversation getConversation()
    {
        return conversation;
    }

    public void setConversation(Conversation conversation)
    {
        this.conversation = conversation;
    }

    public String getSenderUid()
    {
        return senderUid;
    }

    public void setSenderUid(String senderUid)
    {
        this.senderUid = senderUid;
    }

    public String getClientMessageId()
    {
        return clientMessageId;
    }

    public void setClientMessageId(String clientMessageId)
    {
        this.clientMessageId = clientMessageId;
    }

    public String getBody()
    {
        return body;
    }

    public void setBody(String body)
    {
        this.body = body;
    }

    public Instant getCreatedAt()
    {
        return createdAt;
    }

    public List<MessageAttachment> getAttachments()
    {
        return attachments;
    }

    public void addAttachment(MessageAttachment attachment)
    {
        attachments.add(attachment);
        attachment.setMessage(this);
    }

    @PrePersist
    public void onCreate()
    {
        createdAt = Instant.now();
    }
}
