import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { Loader2, MapPin, Search, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { createListing } from "../lib/listings";

const LSU_CENTER = [30.4133, -91.18];
const DEFAULT_ZOOM = 14;

const pinIcon = L.divIcon({
  html: `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="40" viewBox="0 0 28 40">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 26 14 26s14-15.5 14-26C28 6.268 21.732 0 14 0z"
            fill="#eab308" stroke="white" stroke-width="2"/>
      <circle cx="14" cy="14" r="6" fill="white"/>
    </svg>`,
  className: "",
  iconSize: [28, 40],
  iconAnchor: [14, 40],
});

function ClickHandler({ onPick }) {
  useMapEvents({
    click(event) {
      onPick(event.latlng);
    },
  });
  return null;
}

function FlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], 16, { duration: 0.5 });
    }
  }, [position, map]);
  return null;
}

const EMPTY_FORM = {
  name: "",
  address: "",
  price: "",
  beds: "",
  baths: "",
  moveIn: "",
  image: "",
  description: "",
  spotsLeft: "1",
};

export default function AddListingModal({ open, onClose }) {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [position, setPosition] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm(EMPTY_FORM);
      setPosition(null);
      setError("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function reverseGeocode(lat, lng) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.display_name ?? null;
    } catch {
      return null;
    }
  }

  async function handleAddressSearch() {
    if (!form.address.trim()) {
      setError("Type an address first.");
      return;
    }
    setError("");
    setIsSearching(true);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        form.address,
      )}&limit=1`;
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Address lookup failed.");
      const results = await res.json();
      if (!results.length) {
        setError("No matching address found. Try a more specific query.");
        return;
      }
      const { lat, lon, display_name: displayName } = results[0];
      const next = { lat: parseFloat(lat), lng: parseFloat(lon) };
      setPosition(next);
      if (displayName) {
        updateField("address", displayName);
      }
    } catch (err) {
      console.error(err);
      setError("Could not look up that address. Try again.");
    } finally {
      setIsSearching(false);
    }
  }

  async function handleMapPick(latlng) {
    setPosition({ lat: latlng.lat, lng: latlng.lng });
    const display = await reverseGeocode(latlng.lat, latlng.lng);
    if (display) updateField("address", display);
  }

  function canSave() {
    return (
      form.name.trim().length > 0 &&
      Number(form.price) > 0 &&
      position &&
      typeof position.lat === "number" &&
      typeof position.lng === "number"
    );
  }

  async function handleSave() {
    if (!canSave()) {
      setError("Fill in name, price, and pick a location on the map.");
      return;
    }
    setError("");
    setIsSaving(true);
    try {
      await createListing(
        {
          name: form.name,
          address: form.address,
          lat: position.lat,
          lng: position.lng,
          price: Number(form.price),
          beds: Number(form.beds) || 0,
          baths: Number(form.baths) || 0,
          moveIn: form.moveIn,
          image: form.image,
          description: form.description,
          spotsLeft: Number(form.spotsLeft) || 1,
        },
        user,
      );
      onClose?.();
    } catch (err) {
      console.error(err);
      setError(err?.message ?? "Failed to save the listing.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-950/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        ref={dialogRef}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Post a listing</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Other students will see your pin on the map.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3">
            <Field
              label="Listing name"
              required
              value={form.name}
              onChange={(v) => updateField("name", v)}
              placeholder="Cozy 2BR near campus"
            />

            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Price /mo"
                type="number"
                required
                value={form.price}
                onChange={(v) => updateField("price", v)}
                placeholder="750"
              />
              <Field
                label="Move-in"
                value={form.moveIn}
                onChange={(v) => updateField("moveIn", v)}
                placeholder="Aug 1"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Field
                label="Beds"
                type="number"
                value={form.beds}
                onChange={(v) => updateField("beds", v)}
                placeholder="2"
              />
              <Field
                label="Baths"
                type="number"
                value={form.baths}
                onChange={(v) => updateField("baths", v)}
                placeholder="1"
              />
              <Field
                label="Spots left"
                type="number"
                value={form.spotsLeft}
                onChange={(v) => updateField("spotsLeft", v)}
                placeholder="1"
              />
            </div>

            <Field
              label="Image URL (optional)"
              value={form.image}
              onChange={(v) => updateField("image", v)}
              placeholder="https://..."
            />

            <label className="flex flex-col gap-1 text-sm">
              <span className="font-semibold text-slate-700">
                Description (optional)
              </span>
              <textarea
                value={form.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                rows={3}
                className="rounded-lg border border-slate-200 px-3 py-2 focus:border-purple-500 focus:outline-none text-sm"
                placeholder="Anything roommates should know..."
              />
            </label>
          </div>

          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1 text-sm">
              <span className="font-semibold text-slate-700">
                Address <span className="text-rose-500">*</span>
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.address}
                  onChange={(event) =>
                    updateField("address", event.target.value)
                  }
                  placeholder="123 Highland Rd, Baton Rouge, LA"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 focus:border-purple-500 focus:outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddressSearch}
                  disabled={isSearching}
                  className="bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5"
                >
                  {isSearching ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                  Search
                </button>
              </div>
              <span className="text-[11px] text-slate-500">
                Click anywhere on the map to drop a pin instead.
              </span>
            </label>

            <div className="rounded-xl overflow-hidden border border-slate-200 h-64">
              <MapContainer
                center={LSU_CENTER}
                zoom={DEFAULT_ZOOM}
                className="w-full h-full"
                scrollWheelZoom
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ClickHandler onPick={handleMapPick} />
                <FlyTo position={position} />
                {position && (
                  <Marker
                    position={[position.lat, position.lng]}
                    icon={pinIcon}
                  />
                )}
              </MapContainer>
            </div>

            {position ? (
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-purple-700" />
                Pin set at {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
              </p>
            ) : (
              <p className="text-xs text-slate-400">No location picked yet.</p>
            )}
          </div>
        </div>

        {error && (
          <div className="mx-5 mb-3 px-3 py-2 rounded-lg bg-rose-50 text-rose-700 text-xs font-medium">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-2 p-5 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!canSave() || isSaving}
            className="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white text-sm font-semibold flex items-center gap-2"
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            Save listing
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", required }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-semibold text-slate-700">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="rounded-lg border border-slate-200 px-3 py-2 focus:border-purple-500 focus:outline-none text-sm"
      />
    </label>
  );
}
