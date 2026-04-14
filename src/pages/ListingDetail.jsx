import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Bed,
  Bath,
  Calendar,
  DollarSign,
  MapPin,
  MessageSquare,
  Users,
  Home,
  ShieldCheck,
  Wifi,
  Car,
  WashingMachine,
  AirVent,
} from "lucide-react";
import Navbar from "../components/Navbar";
import mockListings from "../data/mockListings";

const colorMap = {
  purple: "bg-purple-200 text-purple-700",
  blue: "bg-blue-200 text-blue-700",
  green: "bg-green-200 text-green-700",
  yellow: "bg-yellow-200 text-yellow-700",
};

const amenities = [
  { icon: Wifi, label: "Wi-Fi Included" },
  { icon: Car, label: "Parking" },
  { icon: WashingMachine, label: "In-Unit Laundry" },
  { icon: AirVent, label: "Central A/C" },
];

export default function ListingDetail() {
  const { id } = useParams();
  const listing = mockListings.find((l) => l.id === Number(id));

  if (!listing) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex flex-col items-center justify-center px-6 py-32 text-center">
          <div className="rounded-2xl bg-slate-200 p-4 text-slate-500">
            <Home className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Listing not found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            This listing doesn&apos;t exist or may have been removed.
          </p>
          <Link
            to="/map"
            className="mt-6 flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Map
          </Link>
        </div>
      </div>
    );
  }

  const totalRoommates = listing.roommates.length + listing.spotsLeft;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          to="/map"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Map
        </Link>

        {/* Hero image */}
        <div className="overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={listing.image.replace("w=400", "w=1200")}
            alt={listing.name}
            className="h-72 w-full object-cover sm:h-96"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.45fr]">
          {/* Left column */}
          <div className="space-y-8">
            {/* Title and price */}
            <section>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                    {listing.name}
                  </h1>
                  <div className="mt-2 flex items-center gap-2 text-slate-500">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{listing.address}</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-green-50 border border-green-200 px-5 py-3 text-center">
                  <p className="text-2xl font-black text-green-700">
                    ${listing.price}
                  </p>
                  <p className="text-xs font-medium text-green-600">per month</p>
                </div>
              </div>
            </section>

            {/* Quick stats */}
            <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Bed className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">{listing.beds}</p>
                <p className="text-xs text-slate-500">
                  Bedroom{listing.beds !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Bath className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">{listing.baths}</p>
                <p className="text-xs text-slate-500">
                  Bathroom{listing.baths !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Calendar className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">{listing.moveIn}</p>
                <p className="text-xs text-slate-500">Move-in</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Users className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {listing.spotsLeft}/{totalRoommates}
                </p>
                <p className="text-xs text-slate-500">Spots Open</p>
              </div>
            </section>

            {/* Description */}
            <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                About this listing
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {listing.name} is located at {listing.address}. This{" "}
                {listing.beds}-bedroom, {listing.baths}-bathroom unit is
                available starting {listing.moveIn} at ${listing.price}/month per
                person.{" "}
                {listing.spotsLeft > 0
                  ? `There ${listing.spotsLeft === 1 ? "is" : "are"} currently ${listing.spotsLeft} spot${listing.spotsLeft !== 1 ? "s" : ""} available for new roommates.`
                  : "All spots are currently filled."}
              </p>
              {listing.roommates.length > 0 && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {listing.roommates.length} verified LSU{" "}
                  {listing.roommates.length === 1 ? "student is" : "students are"}{" "}
                  already signed up for this unit. Connect with them through
                  messages to learn more about the living situation.
                </p>
              )}
            </section>

            {/* Amenities */}
            <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                  >
                    <amenity.icon className="h-5 w-5 text-purple-600" />
                    <span className="text-sm font-medium text-slate-700">
                      {amenity.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* CTA card */}
            <div className="sticky top-20 space-y-6">
              <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-green-700">
                  <ShieldCheck className="h-4 w-4" />
                  Verified LSU Listing
                </div>

                <div className="mb-5 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900">
                    ${listing.price}
                  </span>
                  <span className="text-sm text-slate-500">/mo per person</span>
                </div>

                <div className="mb-5 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Bedrooms</span>
                    <span className="font-semibold text-slate-900">{listing.beds}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Bathrooms</span>
                    <span className="font-semibold text-slate-900">{listing.baths}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Move-in date</span>
                    <span className="font-semibold text-slate-900">{listing.moveIn}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Spots available</span>
                    <span className="font-semibold text-slate-900">
                      {listing.spotsLeft} of {totalRoommates}
                    </span>
                  </div>
                </div>

                <Link
                  to="/messages"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-800"
                >
                  <MessageSquare className="h-4 w-4" />
                  Contact About Listing
                </Link>

                <Link
                  to="/map"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-purple-300 hover:text-purple-700"
                >
                  <MapPin className="h-4 w-4" />
                  View on Map
                </Link>
              </section>

              {/* Current roommates */}
              {listing.roommates.length > 0 && (
                <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Current Roommates
                  </h3>
                  <div className="space-y-3">
                    {listing.roommates.map((rm, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
                            colorMap[rm.color] || "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {rm.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            LSU Student
                          </p>
                          <p className="text-xs text-slate-500">
                            Verified &middot; {rm.initials}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {listing.spotsLeft > 0 && (
                    <p className="mt-4 rounded-xl bg-purple-50 px-3 py-2 text-center text-xs font-medium text-purple-700">
                      {listing.spotsLeft} more spot{listing.spotsLeft !== 1 ? "s" : ""}{" "}
                      available — could be you!
                    </p>
                  )}
                </section>
              )}

              {listing.roommates.length === 0 && listing.spotsLeft > 0 && (
                <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    No roommates yet
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Be the first to join this listing!{" "}
                    {listing.spotsLeft} spot{listing.spotsLeft !== 1 ? "s" : ""}{" "}
                    available.
                  </p>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
