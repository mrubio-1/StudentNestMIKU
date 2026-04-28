import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import PinInfoPanel from "../components/PinInfoPanel";
import ListingCarousel from "../components/ListingCarousel";
import AddListingModal from "../components/AddListingModal";
import mockListings from "../data/mockListings";
import { subscribeToListings } from "../lib/listings";

const BUDGET_DEFAULT = 800;

export default function MapPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedListing, setSelectedListing] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [budget] = useState(BUDGET_DEFAULT);
  const [studentListings, setStudentListings] = useState([]);
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToListings(setStudentListings);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (location.state?.openAddListing) {
      setIsAddOpen(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const allListings = useMemo(() => {
    const tagged = studentListings
      .filter(
        (l) =>
          typeof l.lat === "number" &&
          typeof l.lng === "number" &&
          !Number.isNaN(l.lat) &&
          !Number.isNaN(l.lng),
      )
      .map((l) => ({ ...l, id: `student-${l.id}` }));
    return [...tagged, ...mockListings];
  }, [studentListings]);

  const filteredListings = useMemo(() => {
    if (!searchQuery.trim()) return allListings;
    const q = searchQuery.toLowerCase();
    return allListings.filter(
      (l) =>
        l.name?.toLowerCase().includes(q) ||
        l.address?.toLowerCase().includes(q),
    );
  }, [allListings, searchQuery]);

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

          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 p-3 pb-0 relative">
              <MapView
                listings={filteredListings}
                selectedListing={selectedListing}
                onPinClick={handlePinClick}
              />

              <button
                type="button"
                onClick={() => setIsAddOpen(true)}
                title="Post a listing"
                className="absolute bottom-6 right-6 z-[400] bg-purple-700 hover:bg-purple-800 text-white rounded-full shadow-xl px-4 py-3 flex items-center gap-2 font-semibold text-sm active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
                Post listing
              </button>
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

          <div className="border-t border-slate-200 bg-white shrink-0">
            <ListingCarousel
              listings={filteredListings}
              budget={budget}
              onSelect={handleCarouselSelect}
            />
          </div>
        </div>
      </div>

      <AddListingModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      />
    </div>
  );
}
