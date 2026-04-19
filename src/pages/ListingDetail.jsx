import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AirVent,
  ArrowLeft,
  Bath,
  Bed,
  Calendar,
  Car,
  Flag,
  Home,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Users,
  WashingMachine,
  Wifi,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { getListingById } from "../lib/api/listings";
import { submitReport } from "../lib/api/reports";

const amenityIconMap = {
  "Wi-Fi Included": Wifi,
  Parking: Car,
  "In-Unit Laundry": WashingMachine,
  "Central A/C": AirVent,
};

const colorMap = {
  purple: "bg-purple-200 text-purple-700",
  blue: "bg-blue-200 text-blue-700",
  green: "bg-green-200 text-green-700",
  yellow: "bg-yellow-200 text-yellow-700",
};

export default function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reportReason, setReportReason] = useState("Spam");
  const [reportDetails, setReportDetails] = useState("");
  const [reportStatus, setReportStatus] = useState("");
  const [reportSubmitting, setReportSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadListing() {
      setLoading(true);
      setError("");

      try {
        const nextListing = await getListingById(id);

        if (!active) {
          return;
        }

        if (!nextListing) {
          setError("This listing does not exist or may have been removed.");
          return;
        }

        setListing(nextListing);
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load the listing.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadListing();

    return () => {
      active = false;
    };
  }, [id]);

  async function handleReport(event) {
    event.preventDefault();
    setReportSubmitting(true);
    setReportStatus("");

    try {
      await submitReport({
        targetType: "listing",
        targetId: String(id),
        reason: reportReason,
        details: reportDetails.trim(),
      });

      setReportDetails("");
      setReportStatus("Thanks. Your report has been submitted.");
    } catch (submitError) {
      setReportStatus(
        submitError.message || "Unable to submit the report right now.",
      );
    } finally {
      setReportSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex items-center justify-center px-6 py-32 text-sm text-slate-500">
          Loading listing...
        </div>
      </div>
    );
  }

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
          <p className="mt-2 text-sm text-slate-500">{error}</p>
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

  const totalRoommates = listing.totalSpots || listing.roommates.length + listing.spotsLeft;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/map"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Map
        </Link>

        <div className="overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={listing.images?.[0] || listing.image}
            alt={listing.name}
            className="h-72 w-full object-cover sm:h-96"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.45fr]">
          <div className="space-y-8">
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
                <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-3 text-center">
                  <p className="text-2xl font-black text-green-700">
                    ${listing.price}
                  </p>
                  <p className="text-xs font-medium text-green-600">
                    per month
                  </p>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Bed className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {listing.beds}
                </p>
                <p className="text-xs text-slate-500">
                  Bedroom{listing.beds !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Bath className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {listing.baths}
                </p>
                <p className="text-xs text-slate-500">
                  Bathroom{listing.baths !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Calendar className="mx-auto h-5 w-5 text-purple-600" />
                <p className="mt-2 text-lg font-bold text-slate-900">
                  {listing.moveIn}
                </p>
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

            <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                About this listing
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {listing.description}
              </p>
            </section>

            <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-4 text-lg font-bold text-slate-900">
                Amenities
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity) => {
                  const AmenityIcon = amenityIconMap[amenity] || ShieldCheck;
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                    >
                      <AmenityIcon className="h-5 w-5 text-purple-600" />
                      <span className="text-sm font-medium text-slate-700">
                        {amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="space-y-6">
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
                  <span className="text-sm text-slate-500">
                    /mo per person
                  </span>
                </div>

                <div className="mb-5 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Bedrooms</span>
                    <span className="font-semibold text-slate-900">
                      {listing.beds}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Bathrooms</span>
                    <span className="font-semibold text-slate-900">
                      {listing.baths}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Move-in date</span>
                    <span className="font-semibold text-slate-900">
                      {listing.moveIn}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Spots available</span>
                    <span className="font-semibold text-slate-900">
                      {listing.spotsLeft} of {totalRoommates}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/messages?listing=${listing.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-800"
                >
                  <MessageSquare className="h-4 w-4" />
                  Contact About Listing
                </Link>
              </section>

              <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Flag className="h-4 w-4 text-red-500" />
                  Report listing
                </div>
                <form className="space-y-3" onSubmit={handleReport}>
                  <select
                    value={reportReason}
                    onChange={(event) => setReportReason(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-purple-400 focus:bg-white"
                  >
                    <option>Spam</option>
                    <option>Scam or fraud</option>
                    <option>Incorrect details</option>
                    <option>Safety concern</option>
                  </select>
                  <textarea
                    rows={3}
                    value={reportDetails}
                    onChange={(event) => setReportDetails(event.target.value)}
                    placeholder="Optional details for moderators..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-purple-400 focus:bg-white"
                  />
                  <button
                    type="submit"
                    disabled={reportSubmitting}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {reportSubmitting ? "Submitting report..." : "Submit report"}
                  </button>
                </form>
                {reportStatus ? (
                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {reportStatus}
                  </p>
                ) : null}
              </section>

              {listing.roommates.length > 0 ? (
                <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-bold text-slate-900">
                    Current Roommates
                  </h3>
                  <div className="space-y-3">
                    {listing.roommates.map((roommate) => (
                      <div key={roommate.id} className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
                            colorMap[roommate.color] || "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {roommate.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {roommate.displayName}
                          </p>
                          <p className="text-xs text-slate-500">
                            Verified LSU student
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
