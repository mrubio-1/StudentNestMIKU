package com.studentnest.backend.profiles;

import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "profiles")
public class Profile
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long databaseId;

    @Column(nullable = false, unique = true)
    private String userUid;

    @Column(nullable = false)
    private String email;

    private String displayName;
    private String major;

    @Column(name = "class_year")
    private String year;
    private String budget;
    private String moveIn;
    private String location;

    @Column(length = 4000)
    private String bio;

    @Embedded
    private Lifestyle lifestyle = new Lifestyle();

    private boolean completedOnboarding;
    private Instant createdAt;
    private Instant updatedAt;

    public Long getDatabaseId()
    {
        return databaseId;
    }

    public String getUserUid()
    {
        return userUid;
    }

    public void setUserUid(String userUid)
    {
        this.userUid = userUid;
    }

    public String getEmail()
    {
        return email;
    }

    public void setEmail(String email)
    {
        this.email = email;
    }

    public String getDisplayName()
    {
        return displayName;
    }

    public void setDisplayName(String displayName)
    {
        this.displayName = displayName;
    }

    public String getMajor()
    {
        return major;
    }

    public void setMajor(String major)
    {
        this.major = major;
    }

    public String getYear()
    {
        return year;
    }

    public void setYear(String year)
    {
        this.year = year;
    }

    public String getBudget()
    {
        return budget;
    }

    public void setBudget(String budget)
    {
        this.budget = budget;
    }

    public String getMoveIn()
    {
        return moveIn;
    }

    public void setMoveIn(String moveIn)
    {
        this.moveIn = moveIn;
    }

    public String getLocation()
    {
        return location;
    }

    public void setLocation(String location)
    {
        this.location = location;
    }

    public String getBio()
    {
        return bio;
    }

    public void setBio(String bio)
    {
        this.bio = bio;
    }

    public Lifestyle getLifestyle()
    {
        return lifestyle;
    }

    public void setLifestyle(Lifestyle lifestyle)
    {
        this.lifestyle = lifestyle == null ? new Lifestyle() : lifestyle;
    }

    public boolean isCompletedOnboarding()
    {
        return completedOnboarding;
    }

    public void setCompletedOnboarding(boolean completedOnboarding)
    {
        this.completedOnboarding = completedOnboarding;
    }

    public Instant getCreatedAt()
    {
        return createdAt;
    }

    public Instant getUpdatedAt()
    {
        return updatedAt;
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
