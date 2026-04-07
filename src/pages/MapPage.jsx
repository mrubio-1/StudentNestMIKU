import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import PinInfoPanel from "../components/PinInfoPanel";
import ListingCarousel from "../components/ListingCarousel";
import mockListings from "../data/mockListings";

const BUDGET_DEFAULT = 800;

export default function MapPage() {
  const [selectedListing, setSelectedListing] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [budget] = useState(BUDGET_DEFAULT);

  const filteredListings = useMemo(() => {
    if (!searchQuery.trim()) return mockListings;
    const q = searchQuery.toLowerCase();
    return mockListings.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handlePinClick = (listing) => {
    setSelectedListing(listing);
  };

  const handleCarouselSelect = (listing) => {
    setSelectedListing(listing);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Search Bar */}
          <div className="p-3 bg-white border-b border-slate-200">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-purple-500 focus:outline-none text-sm transition-colors bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          {/* Map + Pin Info */}
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 p-3 pb-0">
              <MapView
                listings={filteredListings}
                selectedListing={selectedListing}
                onPinClick={handlePinClick}
              />
            </div>

            <div className="w-72 border-l border-slate-200 bg-white shrink-0 overflow-y-auto">
              <div className="p-3 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-sm">
                  {selectedListing ? "Listing Details" : "Selected Pin Info"}
                </h2>
              </div>
              <PinInfoPanel listing={selectedListing} />
            </div>
          </div>

          {/* Bottom Carousel */}
          <div className="border-t border-slate-200 bg-white shrink-0">
            <ListingCarousel
              listings={filteredListings}
              budget={budget}
              onSelect={handleCarouselSelect}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
