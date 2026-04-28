package com.studentnest.backend.data;

import com.studentnest.backend.listings.Listing;
import com.studentnest.backend.listings.ListingRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner
{
    private final ListingRepository listingRepository;

    public DataSeeder(ListingRepository listingRepository)
    {
        this.listingRepository = listingRepository;
    }

    @Override
    public void run(String... args)
    {
        if (listingRepository.count() > 0)
        {
            return;
        }

        listingRepository.saveAll(List.of(
                listing(
                        "Tigerland Apartments",
                        "1200 Bob Pettit Blvd, Baton Rouge, LA",
                        30.4080,
                        -91.1685,
                        750,
                        2,
                        1.0,
                        "2026-08-01",
                        2,
                        4,
                        "https://photos.zillowstatic.com/fp/188cdcefecc81c5cbd2a58b69a533a8d-cc_ft_1536.jpg",
                        "Two spots open near Tigerland with parking and an easy commute to campus.",
                        List.of("Wi-Fi Included", "Parking", "Central A/C")
                ),
                listing(
                        "The Cottages at Baton Rouge",
                        "4600 Burbank Dr, Baton Rouge, LA",
                        30.3950,
                        -91.1570,
                        650,
                        4,
                        2.0,
                        "2026-08-15",
                        3,
                        4,
                        "https://imagescdn.homes.com/i2/d6EK03HwxDXSr9eaCWSNT_d6DFeQ8XsoFlKjo2YsRXI/117/maison-burbank-baton-rouge-la-buildingphoto-2.jpg?p=1",
                        "Cottage-style student housing with shared common space and several open rooms.",
                        List.of("Parking", "In-Unit Laundry", "Pet Friendly")
                ),
                listing(
                        "University Club Townhomes",
                        "3531 Nicholson Dr, Baton Rouge, LA",
                        30.4020,
                        -91.1750,
                        890,
                        3,
                        2.0,
                        "2026-07-15",
                        1,
                        3,
                        "https://photos.zillowstatic.com/fp/6f9231f2eac0bc3894dd9acb63acc15f-cc_ft_1152.webp",
                        "Townhome close to Nicholson with one room opening before fall move-in.",
                        List.of("Wi-Fi Included", "Parking", "Gym Access")
                ),
                listing(
                        "Campus Crossing",
                        "2600 Nicholson Dr, Baton Rouge, LA",
                        30.4155,
                        -91.1780,
                        575,
                        2,
                        1.0,
                        "2026-08-01",
                        2,
                        2,
                        "https://photos.zillowstatic.com/fp/637dbab3392064702fde279a15020707-cc_ft_1152.webp",
                        "Budget-friendly apartment near campus with two available rooms.",
                        List.of("Parking", "Central A/C")
                ),
                listing(
                        "The Retreat at Baton Rouge",
                        "3000 Brightside Dr, Baton Rouge, LA",
                        30.3985,
                        -91.1620,
                        720,
                        3,
                        2.0,
                        "2026-08-01",
                        1,
                        3,
                        "https://photos.zillowstatic.com/fp/62573a49c3afdc779566203491189661-cc_ft_1536.jpg",
                        "Shared house-style setup with one open room and a relaxed roommate group.",
                        List.of("In-Unit Laundry", "Parking", "Pet Friendly", "Gym Access")
                )
        ));
    }

    private Listing listing(
            String title,
            String address,
            double latitude,
            double longitude,
            int monthlyRent,
            int bedroomCount,
            double bathroomCount,
            String moveInDate,
            int availableSpots,
            int totalSpots,
            String imageUrl,
            String description,
            List<String> amenities
    ) {
        Listing listing = new Listing();
        listing.setTitle(title);
        listing.setAddress(address);
        listing.setLatitude(latitude);
        listing.setLongitude(longitude);
        listing.setMonthlyRent(monthlyRent);
        listing.setBedroomCount(bedroomCount);
        listing.setBathroomCount(bathroomCount);
        listing.setMoveInDate(moveInDate);
        listing.setAvailableSpots(availableSpots);
        listing.setTotalSpots(totalSpots);
        listing.setImageUrl(imageUrl);
        listing.setDescription(description);
        listing.setAmenities(amenities);
        listing.setOwnerUid("seed-data");
        listing.setOwnerName("StudentNest");

        return listing;
    }
}
