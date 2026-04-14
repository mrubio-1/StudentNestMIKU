import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  User,
  Mail,
  GraduationCap,
  Calendar,
  DollarSign,
  Moon,
  Music,
  PawPrint,
  Cigarette,
  Pencil,
  Save,
  MapPin,
  MessageSquareText,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";

const lifestyleDefaults = {
  sleepSchedule: "Night Owl",
  noiseLevel: "Moderate",
  pets: "No Pets",
  smoking: "Non-Smoker",
  guests: "Occasionally",
  cleanliness: "Clean",
};

const sleepOptions = ["Early Bird", "Night Owl", "Flexible"];
const noiseOptions = ["Quiet", "Moderate", "Loud is Fine"];
const petOptions = ["No Pets", "Has Pets", "Pet Friendly"];
const smokingOptions = ["Non-Smoker", "Smoker", "Outdoors Only"];
const guestOptions = ["Rarely", "Occasionally", "Frequently"];
const cleanlinessOptions = ["Very Clean", "Clean", "Relaxed"];

function TagSelect({ options, value, onChange, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          disabled={disabled}
          onClick={() => onChange(option)}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
            value === option
              ? "bg-purple-600 text-white shadow-sm"
              : disabled
                ? "bg-slate-100 text-slate-400"
                : "bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-purple-700"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { user } = useAuth();

  const isOwnProfile = id === user?.uid || id === "me";

  const [editing, setEditing] = useState(false);

  const [displayName, setDisplayName] = useState("Ahmed H.");
  const [major, setMajor] = useState("Computer Science");
  const [year, setYear] = useState("Junior");
  const [bio, setBio] = useState(
    "Looking for a chill roommate near campus. I keep things clean and mostly study in the evenings. Down for occasional hangouts but respect quiet hours.",
  );
  const [budget, setBudget] = useState("$600 – $800/mo");
  const [moveIn, setMoveIn] = useState("August 2026");
  const [lifestyle, setLifestyle] = useState(lifestyleDefaults);

  function handleSave() {
    setEditing(false);
  }

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <section className="overflow-hidden rounded-[2rem] bg-slate-900 text-white shadow-2xl">
          <div className="relative h-32 bg-gradient-to-r from-purple-700 via-purple-600 to-yellow-500" />

          <div className="relative px-8 pb-8 sm:px-10">
            <div className="-mt-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-slate-900 bg-purple-200 text-2xl font-black text-purple-700 shadow-lg">
                  {initials}
                </div>
                <div className="pb-1">
                  {editing ? (
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="rounded-lg bg-white/10 px-3 py-1.5 text-2xl font-bold text-white outline-none ring-2 ring-purple-400"
                    />
                  ) : (
                    <h1 className="text-2xl font-bold">{displayName}</h1>
                  )}
                  <p className="mt-1 text-sm text-slate-300">{user?.email}</p>
                </div>
              </div>

              <div className="flex gap-3">
                {!isOwnProfile && (
                  <Link
                    to="/messages"
                    className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    Message
                  </Link>
                )}
                {isOwnProfile && (
                  <button
                    type="button"
                    onClick={editing ? handleSave : () => setEditing(true)}
                    className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-purple-700"
                  >
                    {editing ? (
                      <>
                        <Save className="h-4 w-4" /> Save Profile
                      </>
                    ) : (
                      <>
                        <Pencil className="h-4 w-4" /> Edit Profile
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* About */}
          <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-purple-100 p-2.5 text-purple-700">
                <User className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">About</h2>
            </div>

            {editing ? (
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            ) : (
              <p className="text-sm leading-relaxed text-slate-600">{bio}</p>
            )}

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <GraduationCap className="h-4 w-4 text-slate-400" />
                {editing ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={major}
                      onChange={(e) => setMajor(e.target.value)}
                      placeholder="Major"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                    />
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="Year"
                      className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                    />
                  </div>
                ) : (
                  <span className="text-slate-600">
                    {major} &middot; {year}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <DollarSign className="h-4 w-4 text-slate-400" />
                {editing ? (
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                  />
                ) : (
                  <span className="text-slate-600">Budget: {budget}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-slate-400" />
                {editing ? (
                  <input
                    type="text"
                    value={moveIn}
                    onChange={(e) => setMoveIn(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                  />
                ) : (
                  <span className="text-slate-600">Move-in: {moveIn}</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">Baton Rouge, LA</span>
              </div>
            </div>
          </section>

          {/* Lifestyle Preferences */}
          <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-yellow-100 p-2.5 text-yellow-700">
                <Moon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Lifestyle Preferences
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Moon className="h-3.5 w-3.5" /> Sleep Schedule
                </div>
                <TagSelect
                  options={sleepOptions}
                  value={lifestyle.sleepSchedule}
                  onChange={(v) => setLifestyle({ ...lifestyle, sleepSchedule: v })}
                  disabled={!editing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Music className="h-3.5 w-3.5" /> Noise Level
                </div>
                <TagSelect
                  options={noiseOptions}
                  value={lifestyle.noiseLevel}
                  onChange={(v) => setLifestyle({ ...lifestyle, noiseLevel: v })}
                  disabled={!editing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <PawPrint className="h-3.5 w-3.5" /> Pets
                </div>
                <TagSelect
                  options={petOptions}
                  value={lifestyle.pets}
                  onChange={(v) => setLifestyle({ ...lifestyle, pets: v })}
                  disabled={!editing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Cigarette className="h-3.5 w-3.5" /> Smoking
                </div>
                <TagSelect
                  options={smokingOptions}
                  value={lifestyle.smoking}
                  onChange={(v) => setLifestyle({ ...lifestyle, smoking: v })}
                  disabled={!editing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <User className="h-3.5 w-3.5" /> Guests
                </div>
                <TagSelect
                  options={guestOptions}
                  value={lifestyle.guests}
                  onChange={(v) => setLifestyle({ ...lifestyle, guests: v })}
                  disabled={!editing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  ✦ Cleanliness
                </div>
                <TagSelect
                  options={cleanlinessOptions}
                  value={lifestyle.cleanliness}
                  onChange={(v) => setLifestyle({ ...lifestyle, cleanliness: v })}
                  disabled={!editing}
                />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
