import { ArrowRight } from "lucide-react";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?w=400&q=80";

export default function ListingCarousel({ listings, budget, onSelect }) {
  const filtered = listings.filter((l) => l.price <= budget);

  return (
    <div className="py-4 px-2">
      <div className="flex items-center gap-2 mb-3 px-2">
        <h3 className="text-lg font-bold text-slate-900">
          Under ${budget}
        </h3>
        <ArrowRight className="w-5 h-5 text-purple-700" />
        <span className="text-sm text-slate-500">
          {filtered.length} listing{filtered.length !== 1 && "s"}
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 px-2 snap-x snap-mandatory scrollbar-thin">
        {filtered.length === 0 && (
          <p className="text-sm text-slate-400 py-8 px-4">
            No listings under ${budget}. Try a higher budget.
          </p>
        )}
        {filtered.map((listing) => (
          <button
            key={listing.id}
            onClick={() => onSelect(listing)}
            className="snap-start shrink-0 w-48 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden text-left group cursor-pointer"
          >
            <img
              src={listing.image && listing.image.trim() !== "" ? listing.image : PLACEHOLDER_IMAGE}
              alt={listing.name}
              className="w-full h-28 object-cover group-hover:scale-105 transition-transform"
              onError={(event) => {
                event.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
            />
            <div className="p-3">
              <h4 className="text-sm font-bold text-slate-900 truncate">
                {listing.name}
              </h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-slate-500">
                  {listing.beds} bed{listing.beds !== 1 && "s"}
                </span>
                <span className="text-xs font-bold text-green-700">
                  ${listing.price}/mo
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
