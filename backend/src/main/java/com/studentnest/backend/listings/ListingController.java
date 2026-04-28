package com.studentnest.backend.listings;

import com.studentnest.backend.auth.CurrentUserService;
import com.studentnest.backend.auth.UserIdentity;
import com.studentnest.backend.users.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/listings")
public class ListingController
{
    private final CurrentUserService currentUserService;
    private final ListingRepository listingRepository;
    private final UserService userService;

    public ListingController(
            CurrentUserService currentUserService,
            ListingRepository listingRepository,
            UserService userService
    ) {
        this.currentUserService = currentUserService;
        this.listingRepository = listingRepository;
        this.userService = userService;
    }

    @GetMapping
    public Map<String, List<Listing>> getAllListings(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) Integer maxPrice,
            @RequestParam(required = false) Integer bedrooms,
            @RequestParam(required = false) Double bathrooms,
            @RequestParam(required = false) String moveInBy,
            @RequestParam(required = false) Integer minSpotsLeft,
            HttpServletRequest request
    ) {
        currentUserService.requireVerifiedStudent(request);

        List<Listing> filteredListings = listingRepository.findAll()
                .stream()
                .filter(listing -> matchesQuery(listing, query))
                .filter(listing -> maxPrice == null || safeInteger(listing.getMonthlyRent()) <= maxPrice)
                .filter(listing -> bedrooms == null || safeInteger(listing.getBedroomCount()) >= bedrooms)
                .filter(listing -> bathrooms == null || safeDouble(listing.getBathroomCount()) >= bathrooms)
                .filter(listing -> moveInBy == null || isBeforeOrFlexible(listing.getMoveInDate(), moveInBy))
                .filter(listing -> minSpotsLeft == null || safeInteger(listing.getAvailableSpots()) >= minSpotsLeft)
                .toList();

        return Map.of("items", filteredListings);
    }

    @GetMapping("/{id}")
    public Listing getListingById(@PathVariable Long id, HttpServletRequest request)
    {
        currentUserService.requireVerifiedStudent(request);

        return listingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found."));
    }

    @PostMapping
    @Transactional
    public Listing createListing(@RequestBody Listing listing, HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        listing.setOwnerUid(identity.uid());
        listing.setOwnerName(displayName(identity));

        return listingRepository.save(listing);
    }

    @PutMapping("/{id}")
    @Transactional
    public Listing updateListing(
            @PathVariable Long id,
            @RequestBody Listing nextListing,
            HttpServletRequest request
    ) {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found."));

        if (!identity.uid().equals(listing.getOwnerUid()))
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the listing owner can edit this listing.");
        }

        copyEditableFields(listing, nextListing);

        return listingRepository.save(listing);
    }

    @DeleteMapping("/{id}")
    public void deleteListing(@PathVariable Long id, HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found."));

        if (!identity.uid().equals(listing.getOwnerUid()))
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the listing owner can delete this listing.");
        }

        listingRepository.delete(listing);
    }

    private void copyEditableFields(Listing listing, Listing nextListing)
    {
        listing.setTitle(nextListing.getTitle());
        listing.setAddress(nextListing.getAddress());
        listing.setLatitude(nextListing.getLatitude());
        listing.setLongitude(nextListing.getLongitude());
        listing.setMonthlyRent(nextListing.getMonthlyRent());
        listing.setBedroomCount(nextListing.getBedroomCount());
        listing.setBathroomCount(nextListing.getBathroomCount());
        listing.setMoveInDate(nextListing.getMoveInDate());
        listing.setAvailableSpots(nextListing.getAvailableSpots());
        listing.setTotalSpots(nextListing.getTotalSpots());
        listing.setImageUrl(nextListing.getImageUrl());
        listing.setDescription(nextListing.getDescription());
        listing.setAmenities(nextListing.getAmenities());
    }

    private boolean matchesQuery(Listing listing, String query)
    {
        if (query == null || query.isBlank())
        {
            return true;
        }

        String normalizedQuery = query.toLowerCase();
        return safeString(listing.getTitle()).toLowerCase().contains(normalizedQuery)
                || safeString(listing.getAddress()).toLowerCase().contains(normalizedQuery);
    }

    private boolean isBeforeOrFlexible(String moveInDate, String moveInBy)
    {
        return moveInDate == null || moveInDate.isBlank() || moveInDate.compareTo(moveInBy) <= 0;
    }

    private String displayName(UserIdentity identity)
    {
        if (identity.displayName() != null && !identity.displayName().isBlank())
        {
            return identity.displayName();
        }

        return identity.email().split("@")[0];
    }

    private String safeString(String value)
    {
        return value == null ? "" : value;
    }

    private int safeInteger(Integer value)
    {
        return value == null ? 0 : value;
    }

    private double safeDouble(Double value)
    {
        return value == null ? 0 : value;
    }
}
