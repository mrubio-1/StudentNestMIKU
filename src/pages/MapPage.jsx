import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import PinInfoPanel from "../components/PinInfoPanel";
import ListingCarousel from "../components/ListingCarousel";
import {
  DEFAULT_LISTING_FILTERS,
  getListings,
} from "../lib/api/listings";

export default function MapPage() {
  const [filters, setFilters] = useState(DEFAULT_LISTING_FILTERS);
  const [listings, setListings] = useState([]);
  const [selectedListingId, setSelectedListingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const deferredQuery = useDeferredValue(filters.query);
  const effectiveFilters = useMemo(
    () => ({
      ...filters,
      query: deferredQuery,
    }),
    [deferredQuery, filters],
  );

  useEffect(() => {
    let active = true;

    async function loadListings() {
      setLoading(true);
      setError("");

      try {
        const nextListings = await getListings(effectiveFilters);

        if (!active) {
          return;
        }

        setListings(nextListings);
        setSelectedListingId((currentId) => {
          if (currentId && nextListings.some((listing) => listing.id === currentId)) {
            return currentId;
          }

          return nextListings[0]?.id || null;
        });
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(loadError.message || "Unable to load listings right now.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadListings();

    return () => {
      active = false;
    };
  }, [effectiveFilters]);

  const selectedListing = useMemo(
    () => listings.find((listing) => listing.id === selectedListingId) || null,
    [listings, selectedListingId],
  );

  function updateFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function resetFilters() {
    setFilters(DEFAULT_LISTING_FILTERS);
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-3 bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <SlidersHorizontal className="w-4 h-4 text-purple-700" />
                    Refine your search
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Narrow results by price, layout, move-in date, and open
                    spots.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-purple-300 hover:text-purple-700"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
                <label className="relative xl:col-span-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name or address..."
                    value={filters.query}
                    onChange={(event) => updateFilter("query", event.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                  />
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="Max price"
                  value={filters.maxPrice}
                  onChange={(event) => updateFilter("maxPrice", event.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                />

                <select
                  value={filters.bedrooms}
                  onChange={(event) => updateFilter("bedrooms", event.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                >
                  <option value="">Any beds</option>
                  <option value="1">1+ beds</option>
                  <option value="2">2+ beds</option>
                  <option value="3">3+ beds</option>
                  <option value="4">4+ beds</option>
                </select>

                <select
                  value={filters.bathrooms}
                  onChange={(event) => updateFilter("bathrooms", event.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                >
                  <option value="">Any baths</option>
                  <option value="1">1+ baths</option>
                  <option value="2">2+ baths</option>
                  <option value="3">3+ baths</option>
                </select>

                <select
                  value={filters.minSpotsLeft}
                  onChange={(event) => updateFilter("minSpotsLeft", event.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                >
                  <option value="">Any spots</option>
                  <option value="1">1+ spots left</option>
                  <option value="2">2+ spots left</option>
                  <option value="3">3+ spots left</option>
                </select>
              </div>

              <div className="grid gap-3 mt-3 md:grid-cols-3">
                <label className="text-xs text-slate-500">
                  Move in by
                  <input
                    type="date"
                    value={filters.moveInBy}
                    onChange={(event) => updateFilter("moveInBy", event.target.value)}
                    className="mt-1 w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
                  />
                </label>
                <div className="md:col-span-2 flex items-end">
                  <p className="text-sm text-slate-500">
                    {loading
                      ? "Refreshing listings..."
                      : `${listings.length} listing${listings.length !== 1 ? "s" : ""} on the map right now.`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {error ? (
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
                  <h2 className="text-xl font-bold text-slate-900">
                    Listings failed to load
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {error}
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-2xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
                  >
                    Reset filters and try again
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 p-3 pb-0">
                  {loading ? (
                    <div className="h-full rounded-xl border border-slate-200 bg-white flex items-center justify-center text-sm text-slate-500">
                      Loading map data...
                    </div>
                  ) : listings.length === 0 ? (
                    <div className="h-full rounded-xl border border-slate-200 bg-white flex items-center justify-center text-center px-8 text-sm text-slate-500">
                      No listings match the current filter set. Try widening the
                      search or create a new listing.
                    </div>
                  ) : (
                    <MapView
                      listings={listings}
                      selectedListing={selectedListing}
                      onPinClick={(listing) => setSelectedListingId(listing.id)}
                    />
                  )}
                </div>

                <div className="w-72 border-l border-slate-200 bg-white shrink-0 overflow-y-auto">
                  <div className="p-3 border-b border-slate-100">
                    <h2 className="font-bold text-slate-900 text-sm">
                      {selectedListing ? "Listing Details" : "Selected Pin Info"}
                    </h2>
                  </div>
                  <PinInfoPanel listing={selectedListing} />
                </div>
              </>
            )}
          </div>

          <div className="border-t border-slate-200 bg-white shrink-0">
            <ListingCarousel
              listings={listings}
              title="Filtered results"
              summaryLabel={`${listings.length} result${listings.length !== 1 ? "s" : ""}`}
              onSelect={(listing) => setSelectedListingId(listing.id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
