import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

const LSU_CENTER = [30.4133, -91.1800];
const DEFAULT_ZOOM = 14;

function createPinIcon({ isSelected, isStudentAdded }) {
  const fill = isSelected
    ? "#eab308"
    : isStudentAdded
      ? "#16a34a"
      : "#7e22ce";
  const stroke = isStudentAdded && !isSelected ? "#eab308" : "white";
  const strokeWidth = isStudentAdded && !isSelected ? 3 : 2;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="40" viewBox="0 0 28 40">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 26 14 26s14-15.5 14-26C28 6.268 21.732 0 14 0z"
            fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>
      <circle cx="14" cy="14" r="6" fill="white"/>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: "",
    iconSize: [28, 40],
    iconAnchor: [14, 40],
    popupAnchor: [0, -40],
  });
}

function FlyToSelected({ selected }) {
  const map = useMap();
  useEffect(() => {
    if (selected) {
      map.flyTo([selected.lat, selected.lng], 15, { duration: 0.6 });
    }
  }, [selected, map]);
  return null;
}

export default function MapView({ listings, selectedListing, onPinClick }) {
  return (
    <MapContainer
      center={LSU_CENTER}
      zoom={DEFAULT_ZOOM}
      className="w-full h-full rounded-xl z-0"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToSelected selected={selectedListing} />
      {listings.map((listing) => (
        <Marker
          key={listing.id}
          position={[listing.lat, listing.lng]}
          icon={createPinIcon({
            isSelected: selectedListing?.id === listing.id,
            isStudentAdded: Boolean(listing.isStudentAdded),
          })}
          eventHandlers={{ click: () => onPinClick(listing) }}
        >
          <Popup>
            <div className="text-sm font-semibold">{listing.name}</div>
            <div className="text-xs text-slate-500">${listing.price}/mo</div>
            {listing.isStudentAdded && (
              <div className="text-[10px] text-green-700 font-semibold mt-0.5">
                Student-posted
              </div>
            )}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
