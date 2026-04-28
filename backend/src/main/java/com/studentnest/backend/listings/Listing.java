package com.studentnest.backend.listings;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "listings")
public class Listing
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String address;

    private Double latitude;
    private Double longitude;
    private Integer monthlyRent;
    private Integer bedroomCount;
    private Double bathroomCount;
    private String moveInDate;
    private Integer availableSpots;
    private Integer totalSpots;
    private String imageUrl;

    @Column(length = 5000)
    private String description;

    @ElementCollection
    private List<String> amenities = new ArrayList<>();

    private String ownerUid;
    private String ownerName;
    private Instant createdAt;
    private Instant updatedAt;

    public Long getId()
    {
        return id;
    }

    public String getTitle()
    {
        return title;
    }

    public void setTitle(String title)
    {
        this.title = title;
    }

    public String getAddress()
    {
        return address;
    }

    public void setAddress(String address)
    {
        this.address = address;
    }

    public Double getLatitude()
    {
        return latitude;
    }

    public void setLatitude(Double latitude)
    {
        this.latitude = latitude;
    }

    public Double getLongitude()
    {
        return longitude;
    }

    public void setLongitude(Double longitude)
    {
        this.longitude = longitude;
    }

    public Integer getMonthlyRent()
    {
        return monthlyRent;
    }

    public void setMonthlyRent(Integer monthlyRent)
    {
        this.monthlyRent = monthlyRent;
    }

    public Integer getBedroomCount()
    {
        return bedroomCount;
    }

    public void setBedroomCount(Integer bedroomCount)
    {
        this.bedroomCount = bedroomCount;
    }

    public Double getBathroomCount()
    {
        return bathroomCount;
    }

    public void setBathroomCount(Double bathroomCount)
    {
        this.bathroomCount = bathroomCount;
    }

    public String getMoveInDate()
    {
        return moveInDate;
    }

    public void setMoveInDate(String moveInDate)
    {
        this.moveInDate = moveInDate;
    }

    public Integer getAvailableSpots()
    {
        return availableSpots;
    }

    public void setAvailableSpots(Integer availableSpots)
    {
        this.availableSpots = availableSpots;
    }

    public Integer getTotalSpots()
    {
        return totalSpots;
    }

    public void setTotalSpots(Integer totalSpots)
    {
        this.totalSpots = totalSpots;
    }

    public String getImageUrl()
    {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl)
    {
        this.imageUrl = imageUrl;
    }

    public String getDescription()
    {
        return description;
    }

    public void setDescription(String description)
    {
        this.description = description;
    }

    public List<String> getAmenities()
    {
        return amenities;
    }

    public void setAmenities(List<String> amenities)
    {
        this.amenities = amenities == null ? new ArrayList<>() : amenities;
    }

    public String getOwnerUid()
    {
        return ownerUid;
    }

    public void setOwnerUid(String ownerUid)
    {
        this.ownerUid = ownerUid;
    }

    public String getOwnerName()
    {
        return ownerName;
    }

    public void setOwnerName(String ownerName)
    {
        this.ownerName = ownerName;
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
