package com.studentnest.backend.listings;

import jakarta.persistence.*;

@Entity
@Table(name = "listings")
public class Listing
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private Integer price;
    private String moveInDate;
    private Integer totalBedrooms;
    private Integer totalBathrooms;
    private Integer spotsAvailable;
    private String unitType;
    private String description;
    private String location;
    private String distanceToCampus;

    public Listing()
    {
    }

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

    public Integer getPrice()
    {
        return price;
    }

    public void setPrice(Integer price)
    {
        this.price = price;
    }

    public String getMoveInDate()
    {
        return moveInDate;
    }

    public void setMoveInDate(String moveInDate)
    {
        this.moveInDate = moveInDate;
    }

    public Integer getTotalBedrooms()
    {
        return totalBedrooms;
    }

    public void setTotalBedrooms(Integer totalBedrooms)
    {
        this.totalBedrooms = totalBedrooms;
    }

    public Integer getTotalBathrooms()
    {
        return totalBathrooms;
    }

    public void setTotalBathrooms(Integer totalBathrooms)
    {
        this.totalBathrooms = totalBathrooms;
    }

    public Integer getSpotsAvailable()
    {
        return spotsAvailable;
    }

    public void setSpotsAvailable(Integer spotsAvailable)
    {
        this.spotsAvailable = spotsAvailable;
    }

    public String getUnitType()
    {
        return unitType;
    }

    public void setUnitType(String unitType)
    {
        this.unitType = unitType;
    }

    public String getDescription()
    {
        return description;
    }

    public void setDescription(String description)
    {
        this.description = description;
    }

    public String getLocation()
    {
        return location;
    }

    public void setLocation(String location)
    {
        this.location = location;
    }

    public String getDistanceToCampus()
    {
        return distanceToCampus;
    }

    public void setDistanceToCampus(String distanceToCampus)
    {
        this.distanceToCampus = distanceToCampus;
    }
}