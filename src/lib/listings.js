import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const LISTINGS_COLLECTION = "listings";

function normalizeListing(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    name: data.name ?? "Untitled listing",
    address: data.address ?? "",
    lat: typeof data.lat === "number" ? data.lat : Number(data.lat),
    lng: typeof data.lng === "number" ? data.lng : Number(data.lng),
    price: typeof data.price === "number" ? data.price : Number(data.price ?? 0),
    beds: typeof data.beds === "number" ? data.beds : Number(data.beds ?? 0),
    baths: typeof data.baths === "number" ? data.baths : Number(data.baths ?? 0),
    moveIn: data.moveIn ?? "",
    image: data.image ?? "",
    description: data.description ?? "",
    roommates: Array.isArray(data.roommates) ? data.roommates : [],
    spotsLeft: typeof data.spotsLeft === "number" ? data.spotsLeft : 1,
    ownerUid: data.ownerUid ?? null,
    ownerEmail: data.ownerEmail ?? null,
    isStudentAdded: data.isStudentAdded ?? true,
    createdAt: data.createdAt ?? null,
  };
}

export function subscribeToListings(callback) {
  const q = query(
    collection(db, LISTINGS_COLLECTION),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const listings = snapshot.docs.map(normalizeListing);
      callback(listings);
    },
    (error) => {
      console.error("Failed to subscribe to listings:", error);
      callback([]);
    },
  );
}

export async function createListing(data, user) {
  if (!user?.uid) {
    throw new Error("You must be signed in to post a listing.");
  }

  if (
    typeof data.lat !== "number" ||
    typeof data.lng !== "number" ||
    Number.isNaN(data.lat) ||
    Number.isNaN(data.lng)
  ) {
    throw new Error("Listing must have a valid lat/lng.");
  }

  const payload = {
    name: (data.name ?? "").trim(),
    address: (data.address ?? "").trim(),
    lat: data.lat,
    lng: data.lng,
    price: Number(data.price) || 0,
    beds: Number(data.beds) || 0,
    baths: Number(data.baths) || 0,
    moveIn: (data.moveIn ?? "").trim(),
    image: (data.image ?? "").trim(),
    description: (data.description ?? "").trim(),
    roommates: [],
    spotsLeft: Number(data.spotsLeft) || 1,
    ownerUid: user.uid,
    ownerEmail: user.email ?? null,
    isStudentAdded: true,
    createdAt: serverTimestamp(),
  };

  const ref = await addDoc(collection(db, LISTINGS_COLLECTION), payload);
  return ref.id;
}
