package com.studentnest.backend.reports;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "reports")
public class Report
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String targetType;
    private String targetId;
    private String reason;

    @Column(length = 4000)
    private String details;

    private String reporterUid;
    private String reporterEmail;
    private Instant createdAt;

    public Long getId()
    {
        return id;
    }

    public String getTargetType()
    {
        return targetType;
    }

    public void setTargetType(String targetType)
    {
        this.targetType = targetType;
    }

    public String getTargetId()
    {
        return targetId;
    }

    public void setTargetId(String targetId)
    {
        this.targetId = targetId;
    }

    public String getReason()
    {
        return reason;
    }

    public void setReason(String reason)
    {
        this.reason = reason;
    }

    public String getDetails()
    {
        return details;
    }

    public void setDetails(String details)
    {
        this.details = details;
    }

    public String getReporterUid()
    {
        return reporterUid;
    }

    public void setReporterUid(String reporterUid)
    {
        this.reporterUid = reporterUid;
    }

    public String getReporterEmail()
    {
        return reporterEmail;
    }

    public void setReporterEmail(String reporterEmail)
    {
        this.reporterEmail = reporterEmail;
    }

    public Instant getCreatedAt()
    {
        return createdAt;
    }

    @PrePersist
    public void onCreate()
    {
        createdAt = Instant.now();
    }
}
