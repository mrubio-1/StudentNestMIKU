import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Home, MapPin, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import {
  LISTING_AMENITY_OPTIONS,
  createListing,
} from "../lib/api/listings";

const LSU_LATITUDE = "30.4133";
const LSU_LONGITUDE = "-91.1800";

const initialFormState = {
  title: "",
  address: "",
  latitude: LSU_LATITUDE,
  longitude: LSU_LONGITUDE,
  monthlyRent: "",
  bedroomCount: "",
  bathroomCount: "",
  moveInDate: "",
  availableSpots: "",
  totalSpots: "",
  imageUrl: "",
  description: "",
  amenities: ["Wi-Fi Included", "Parking"],
};

export default function CreateListing() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState(initialFormState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateField(field, value) {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function toggleAmenity(amenity) {
    setFormState((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const createdListing = await createListing(formState);
      navigate(`/listing/${createdListing.id}`);
    } catch (submitError) {
      setError(submitError.message || "Unable to create the listing.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
                  Create Listing
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-900">
                  Post a new housing opening
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Share the basics so other LSU students can tell right away if
                  the place is a fit.
                </p>
              </div>
              <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                <Home className="h-6 w-6" />
              </div>
            </div>

            {error ? (
              <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
                {error}
              </div>
            ) : null}

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Listing title
                  </span>
                  <input
                    type="text"
                    required
                    value={formState.title}
                    onChange={(event) => updateField("title", event.target.value)}
                    placeholder="Tigerland Apartments - 2 spots open"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Address
                  </span>
                  <input
                    type="text"
                    required
                    value={formState.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    placeholder="1200 Bob Pettit Blvd, Baton Rouge, LA"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Latitude
                  </span>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={formState.latitude}
                    onChange={(event) =>
                      updateField("latitude", event.target.value)
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Longitude
                  </span>
                  <input
                    type="number"
                    step="0.0001"
                    required
                    value={formState.longitude}
                    onChange={(event) =>
                      updateField("longitude", event.target.value)
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Monthly rent
                  </span>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formState.monthlyRent}
                    onChange={(event) =>
                      updateField("monthlyRent", event.target.value)
                    }
                    placeholder="750"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Move-in date
                  </span>
                  <input
                    type="date"
                    required
                    value={formState.moveInDate}
                    onChange={(event) =>
                      updateField("moveInDate", event.target.value)
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Bedrooms
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formState.bedroomCount}
                    onChange={(event) =>
                      updateField("bedroomCount", event.target.value)
                    }
                    placeholder="2"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Bathrooms
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    required
                    value={formState.bathroomCount}
                    onChange={(event) =>
                      updateField("bathroomCount", event.target.value)
                    }
                    placeholder="1"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Spots available
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formState.availableSpots}
                    onChange={(event) =>
                      updateField("availableSpots", event.target.value)
                    }
                    placeholder="2"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Total spots
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formState.totalSpots}
                    onChange={(event) =>
                      updateField("totalSpots", event.target.value)
                    }
                    placeholder="4"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Photo URL
                  </span>
                  <input
                    type="url"
                    value={formState.imageUrl}
                    onChange={(event) =>
                      updateField("imageUrl", event.target.value)
                    }
                    placeholder="https://..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </span>
                <textarea
                  required
                  rows={5}
                  value={formState.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe the apartment, current roommates, lifestyle, and any lease details."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </label>

              <div>
                <span className="mb-3 block text-sm font-semibold text-slate-700">
                  Amenities
                </span>
                <div className="flex flex-wrap gap-3">
                  {LISTING_AMENITY_OPTIONS.map((amenity) => {
                    const selected = formState.amenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                          selected
                            ? "bg-purple-600 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-purple-700"
                        }`}
                      >
                        {amenity}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Creating listing..." : "Create Listing"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </section>

          <aside className="space-y-6">
            <section className="rounded-[2rem] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-yellow-300">
                <Sparkles className="h-4 w-4" />
                Posting tips
              </div>
              <h2 className="mt-5 text-3xl font-black tracking-tight">
                Make your listing easy to trust.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Add the exact address, honest pricing, a clear move-in date, and
                how many spots are really open. The clearer you are here, the
                fewer back-and-forth messages you will need later.
              </p>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Strong listing details
                  </h3>
                  <p className="text-sm text-slate-500">
                    Good details help students compare places faster.
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                <li>Use the real apartment address instead of a vague area.</li>
                <li>Include a photo link if you have one.</li>
                <li>Mention roommate expectations and lease details in the description.</li>
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
