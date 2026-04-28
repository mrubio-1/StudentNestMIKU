package com.studentnest.backend.profiles;

import jakarta.persistence.*;

@Entity
@Table(name = "profiles")
public class Profile
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String bio;
    private String major;
    private String classification;
    private String sleepSchedule;
    private String cleanlinessLevel;

    public Profile()
    {
    }

    public Long getId()
    {
        return id;
    }

    public String getBio()
    {
        return bio;
    }

    public void setBio(String bio)
    {
        this.bio = bio;
    }

    public String getMajor()
    {
        return major;
    }

    public void setMajor(String major)
    {
        this.major = major;
    }

    public String getClassification()
    {
        return classification;
    }

    public void setClassification(String classification)
    {
        this.classification = classification;
    }

    public String getSleepSchedule()
    {
        return sleepSchedule;
    }

    public void setSleepSchedule(String sleepSchedule)
    {
        this.sleepSchedule = sleepSchedule;
    }

    public String getCleanlinessLevel()
    {
        return cleanlinessLevel;
    }

    public void setCleanlinessLevel(String cleanlinessLevel)
    {
        this.cleanlinessLevel = cleanlinessLevel;
    }
}