package com.studentnest.backend.listings;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
public class ListingController
{
    private ListingRepository listingRepository;

    public ListingController(ListingRepository listingRepository)
    {
        this.listingRepository = listingRepository;
    }

    @GetMapping
    public List<Listing> getAllListings()
    {
        return listingRepository.findAll();
    }

    @GetMapping("/{id}")
    public Listing getListingById(@PathVariable Long id)
    {
        return listingRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Listing createListing(@RequestBody Listing listing)
    {
        return listingRepository.save(listing);
    }

    @PutMapping("/{id}")
    public Listing updateListing(@PathVariable Long id, @RequestBody Listing newListing)
    {
        Listing oldListing = listingRepository.findById(id).orElse(null);

        if (oldListing == null)
        {
            return null;
        }

        oldListing.setTitle(newListing.getTitle());
        oldListing.setPrice(newListing.getPrice());
        oldListing.setMoveInDate(newListing.getMoveInDate());
        oldListing.setTotalBedrooms(newListing.getTotalBedrooms());
        oldListing.setTotalBathrooms(newListing.getTotalBathrooms());
        oldListing.setSpotsAvailable(newListing.getSpotsAvailable());
        oldListing.setUnitType(newListing.getUnitType());
        oldListing.setDescription(newListing.getDescription());
        oldListing.setLocation(newListing.getLocation());
        oldListing.setDistanceToCampus(newListing.getDistanceToCampus());

        return listingRepository.save(oldListing);
    }

    @DeleteMapping("/{id}")
    public String deleteListing(@PathVariable Long id)
    {
        listingRepository.deleteById(id);
        return "Listing deleted";
    }
}