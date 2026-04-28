import { Link } from "react-router-dom";
import { MapPin, MessageSquare, ArrowRight, ShieldCheck } from "lucide-react";

const colorMap = {
  purple: "bg-purple-200 text-purple-700",
  blue: "bg-blue-200 text-blue-700",
  green: "bg-green-200 text-green-700",
  yellow: "bg-yellow-200 text-yellow-700",
};

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?w=400&q=80";

export default function PinInfoPanel({ listing }) {
  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3 p-6">
        <MapPin className="w-10 h-10 text-slate-300" />
        <p className="text-sm text-center font-medium">
          Click a pin on the map to see listing details
        </p>
      </div>
    );
  }

  const roommates = Array.isArray(listing.roommates) ? listing.roommates : [];
  const spotsLeft =
    typeof listing.spotsLeft === "number" ? listing.spotsLeft : 0;
  const beds = listing.beds ?? 0;
  const baths = listing.baths ?? 0;
  const image = listing.image && listing.image.trim() !== ""
    ? listing.image
    : PLACEHOLDER_IMAGE;

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <img
        src={image}
        alt={listing.name}
        className="w-full h-36 object-cover rounded-xl"
        onError={(event) => {
          event.currentTarget.src = PLACEHOLDER_IMAGE;
        }}
      />

      <div className="p-4 flex flex-col gap-3 flex-1">
        {listing.isStudentAdded && (
          <div className="inline-flex items-center gap-1.5 self-start rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-green-700">
            <ShieldCheck className="h-3 w-3" />
            Student posted
          </div>
        )}

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-slate-900 leading-tight">
            {listing.name}
          </h3>
          <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md whitespace-nowrap">
            ${listing.price}/mo
          </span>
        </div>

        {listing.address && (
          <p className="text-xs text-slate-500">{listing.address}</p>
        )}

        {listing.isStudentAdded && listing.ownerEmail && (
          <p className="text-[11px] text-slate-500">
            Posted by{" "}
            <span className="font-semibold text-slate-700">
              {listing.ownerEmail}
            </span>
          </p>
        )}

        <div className="flex gap-3 text-xs text-slate-600 flex-wrap">
          <span className="bg-slate-100 px-2 py-1 rounded-md">
            {beds} bed{beds !== 1 && "s"}
          </span>
          <span className="bg-slate-100 px-2 py-1 rounded-md">
            {baths} bath{baths !== 1 && "s"}
          </span>
          {listing.moveIn && (
            <span className="bg-slate-100 px-2 py-1 rounded-md">
              {listing.moveIn}
            </span>
          )}
        </div>

        {listing.description && (
          <p className="text-xs text-slate-600 leading-5">
            {listing.description}
          </p>
        )}

        {roommates.length > 0 && (
          <div className="flex items-center gap-2 mt-1">
            <div className="flex -space-x-2">
              {roommates.map((rm, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${
                    colorMap[rm.color] || "bg-slate-200 text-slate-700"
                  }`}
                >
                  {rm.initials}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-500">
              {spotsLeft} spot{spotsLeft !== 1 && "s"} left
            </span>
          </div>
        )}

        {roommates.length === 0 && spotsLeft > 0 && (
          <p className="text-xs text-slate-500">
            {spotsLeft} spot{spotsLeft !== 1 && "s"} available
          </p>
        )}

        <div className="flex flex-col gap-2 mt-auto pt-3">
          <Link
            to={`/listing/${listing.id}`}
            className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            View Details <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to={`/messages?listing=${listing.id}`}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" /> Message
          </Link>
        </div>
      </div>
    </div>
  );
}
