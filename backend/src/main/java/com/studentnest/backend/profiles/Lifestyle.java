package com.studentnest.backend.profiles;

import jakarta.persistence.Embeddable;

@Embeddable
public class Lifestyle
{
    private String sleepSchedule;
    private String noiseLevel;
    private String pets;
    private String smoking;
    private String guests;
    private String cleanliness;

    public String getSleepSchedule()
    {
        return sleepSchedule;
    }

    public void setSleepSchedule(String sleepSchedule)
    {
        this.sleepSchedule = sleepSchedule;
    }

    public String getNoiseLevel()
    {
        return noiseLevel;
    }

    public void setNoiseLevel(String noiseLevel)
    {
        this.noiseLevel = noiseLevel;
    }

    public String getPets()
    {
        return pets;
    }

    public void setPets(String pets)
    {
        this.pets = pets;
    }

    public String getSmoking()
    {
        return smoking;
    }

    public void setSmoking(String smoking)
    {
        this.smoking = smoking;
    }

    public String getGuests()
    {
        return guests;
    }

    public void setGuests(String guests)
    {
        this.guests = guests;
    }

    public String getCleanliness()
    {
        return cleanliness;
    }

    public void setCleanliness(String cleanliness)
    {
        this.cleanliness = cleanliness;
    }
}
