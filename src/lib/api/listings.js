import mockListings from "../../data/mockListings";
import { request } from "./client";
import { USE_MOCK_API } from "./config";
import { readStoredValue, writeStoredValue } from "./storage";

const DEFAULT_DESCRIPTION =
  "Student-created listing near LSU with space for a roommate.";
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80";

export const LISTING_AMENITY_OPTIONS = [
  "Wi-Fi Included",
  "Parking",
  "In-Unit Laundry",
  "Central A/C",
  "Pet Friendly",
  "Gym Access",
];

export const DEFAULT_LISTING_FILTERS = {
  query: "",
  maxPrice: "",
  bedrooms: "",
  bathrooms: "",
  moveInBy: "",
  minSpotsLeft: "",
};

const LISTING_STORAGE_KEY = "listings";

function loadListingsStore() {
  return readStoredValue(
    LISTING_STORAGE_KEY,
    mockListings.map((listing) => normalizeListing(listing)),
  );
}

function saveListingsStore(listings) {
  writeStoredValue(LISTING_STORAGE_KEY, listings);
}

function formatMoveInLabel(value) {
  if (!value) {
    return "Flexible";
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  }

  return value;
}

function normalizeRoommates(roommates = []) {
  return roommates.map((roommate, index) => ({
    id: roommate.id || `roommate-${index + 1}`,
    initials:
      roommate.initials ||
      roommate.displayName
        ?.split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() ||
      "SN",
    color: roommate.color || "purple",
    displayName: roommate.displayName || "LSU Student",
  }));
}

function normalizeListing(record) {
  const image = record.image || record.imageUrl || record.thumbnailUrl || DEFAULT_IMAGE;
  const moveInLabel = record.moveIn || formatMoveInLabel(record.moveInDate);
  const spotsLeft = Number(record.spotsLeft ?? record.availableSpots ?? 1);
  const beds = Number(record.beds ?? record.bedroomCount ?? 1);
  const baths = Number(record.baths ?? record.bathroomCount ?? 1);
  const roommates = normalizeRoommates(record.roommates);
  const totalSpots =
    Number(record.totalSpots ?? record.totalOccupancy) ||
    roommates.length + spotsLeft;

  return {
    id: String(record.id),
    name: record.name || record.title || "Untitled Listing",
    address: record.address || record.location?.address || "",
    lat: Number(record.lat ?? record.latitude ?? record.location?.latitude ?? record.location?.lat ?? 30.4133),
    lng: Number(record.lng ?? record.longitude ?? record.location?.longitude ?? record.location?.lng ?? -91.18),
    price: Number(record.price ?? record.monthlyRent ?? 0),
    beds,
    baths,
    moveIn: moveInLabel,
    moveInDate: record.moveInDate || "",
    image,
    images: record.images || record.imageUrls || [image],
    roommates,
    spotsLeft,
    totalSpots,
    description: record.description || DEFAULT_DESCRIPTION,
    amenities: record.amenities || LISTING_AMENITY_OPTIONS.slice(0, 4),
    owner: record.owner || {
      id: record.ownerId || "studentnest-owner",
      displayName: record.ownerName || "LSU Student",
    },
  };
}

function filterListings(listings, filters) {
  return listings.filter((listing) => {
    const matchesQuery = filters.query
      ? [listing.name, listing.address].some((field) =>
          field.toLowerCase().includes(filters.query.toLowerCase()),
        )
      : true;

    const matchesPrice = filters.maxPrice
      ? listing.price <= Number(filters.maxPrice)
      : true;

    const matchesBedrooms = filters.bedrooms
      ? listing.beds >= Number(filters.bedrooms)
      : true;

    const matchesBathrooms = filters.bathrooms
      ? listing.baths >= Number(filters.bathrooms)
      : true;

    const matchesSpots = filters.minSpotsLeft
      ? listing.spotsLeft >= Number(filters.minSpotsLeft)
      : true;

    const matchesMoveIn = filters.moveInBy
      ? !listing.moveInDate || listing.moveInDate <= filters.moveInBy
      : true;

    return (
      matchesQuery &&
      matchesPrice &&
      matchesBedrooms &&
      matchesBathrooms &&
      matchesSpots &&
      matchesMoveIn
    );
  });
}

function toQueryString(filters) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  const query = params.toString();
  return query ? `?${query}` : "";
}

function serializeListingPayload(input) {
  return {
    title: input.title.trim(),
    address: input.address.trim(),
    latitude: Number(input.latitude),
    longitude: Number(input.longitude),
    monthlyRent: Number(input.monthlyRent),
    bedroomCount: Number(input.bedroomCount),
    bathroomCount: Number(input.bathroomCount),
    moveInDate: input.moveInDate,
    availableSpots: Number(input.availableSpots),
    totalSpots: Number(input.totalSpots),
    imageUrl: input.imageUrl.trim(),
    description: input.description.trim(),
    amenities: input.amenities,
  };
}

export async function getListings(filters = {}) {
  const mergedFilters = {
    ...DEFAULT_LISTING_FILTERS,
    ...filters,
  };

  if (USE_MOCK_API) {
    return filterListings(loadListingsStore(), mergedFilters);
  }

  const payload = await request(`/listings${toQueryString(mergedFilters)}`);
  const items = payload?.items || payload || [];
  return items.map((item) => normalizeListing(item));
}

export async function getListingById(id) {
  if (USE_MOCK_API) {
    const listingStore = loadListingsStore();
    const listing = listingStore.find((item) => item.id === String(id));
    return listing || null;
  }

  const payload = await request(`/listings/${id}`);
  return payload ? normalizeListing(payload) : null;
}

export async function createListing(input) {
  const payload = serializeListingPayload(input);

  if (USE_MOCK_API) {
    const listingStore = loadListingsStore();
    const nextId = String(
      Math.max(...listingStore.map((listing) => Number(listing.id)), 0) + 1,
    );
    const createdListing = normalizeListing({
      id: nextId,
      name: payload.title,
      address: payload.address,
      lat: payload.latitude,
      lng: payload.longitude,
      price: payload.monthlyRent,
      beds: payload.bedroomCount,
      baths: payload.bathroomCount,
      moveInDate: payload.moveInDate,
      image: payload.imageUrl || DEFAULT_IMAGE,
      description: payload.description,
      amenities: payload.amenities,
      roommates: [],
      spotsLeft: payload.availableSpots,
      totalSpots: payload.totalSpots,
      ownerName: "You",
    });

    listingStore.unshift(createdListing);
    saveListingsStore(listingStore);
    return createdListing;
  }

  const response = await request("/listings", {
    method: "POST",
    body: payload,
  });

  return normalizeListing(response);
}
