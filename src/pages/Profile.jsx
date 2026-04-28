import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Calendar,
  Cigarette,
  DollarSign,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquareText,
  Moon,
  Music,
  PawPrint,
  Pencil,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";
import { getProfile, updateMyProfile } from "../lib/api/profile";

const sleepOptions = ["Early Bird", "Night Owl", "Flexible"];
const noiseOptions = ["Quiet", "Moderate", "Loud is Fine"];
const petOptions = ["No Pets", "Has Pets", "Pet Friendly"];
const smokingOptions = ["Non-Smoker", "Smoker", "Outdoors Only"];
const guestOptions = ["Rarely", "Occasionally", "Frequently"];
const cleanlinessOptions = ["Very Clean", "Clean", "Relaxed"];

function TagSelect({ disabled, onChange, options, value }) {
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
  const isOwnProfile = id === "me" || id === user?.uid;

  const [profile, setProfile] = useState(null);
  const [draft, setDraft] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setError("");

      try {
        const nextProfile = await getProfile(id, user);

        if (!active) {
          return;
        }

        setProfile(nextProfile);
        setDraft(nextProfile);
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load this profile.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (user) {
      void loadProfile();
    }

    return () => {
      active = false;
    };
  }, [id, user]);

  function updateField(field, value) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateLifestyle(field, value) {
    setDraft((current) => ({
      ...current,
      lifestyle: {
        ...current.lifestyle,
        [field]: value,
      },
    }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      const updatedProfile = await updateMyProfile(draft, user);
      setProfile(updatedProfile);
      setDraft(updatedProfile);
      setEditing(false);
    } catch (saveError) {
      setError(saveError.message || "Unable to save your profile.");
    } finally {
      setSaving(false);
    }
  }

  const currentProfile = editing ? draft : profile;
  const lifestyle = currentProfile?.lifestyle || {};
  const initials = currentProfile?.displayName
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "SN";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
            Loading profile...
          </div>
        ) : error && !currentProfile ? (
          <div className="rounded-[1.75rem] border border-red-200 bg-white p-10 text-center text-sm text-red-500 shadow-sm">
            {error}
          </div>
        ) : (
          <>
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
                          value={draft.displayName || ""}
                          onChange={(event) =>
                            updateField("displayName", event.target.value)
                          }
                          className="rounded-lg bg-white/10 px-3 py-1.5 text-2xl font-bold text-white outline-none ring-2 ring-purple-400"
                        />
                      ) : (
                        <h1 className="text-2xl font-bold">
                          {currentProfile.displayName}
                        </h1>
                      )}
                      <p className="mt-1 text-sm text-slate-300">
                        {currentProfile.email}
                      </p>
                      {isOwnProfile ? (
                        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-500/15 px-3 py-1.5 text-xs font-semibold text-green-200">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          LSU email verified
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {!isOwnProfile ? (
                      <Link
                        to="/messages"
                        className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
                      >
                        <MessageSquareText className="h-4 w-4" />
                        Message
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={
                          editing ? handleSave : () => setEditing(true)
                        }
                        disabled={saving}
                        className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {editing ? (
                          <>
                            <Save className="h-4 w-4" />{" "}
                            {saving ? "Saving..." : "Save Profile"}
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

            {error ? (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            ) : null}

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
              <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-2xl bg-purple-100 p-2.5 text-purple-700">
                    <User className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">About</h2>
                </div>

                {editing ? (
                  <textarea
                    value={draft.bio}
                    onChange={(event) => updateField("bio", event.target.value)}
                    rows={4}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                ) : (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {currentProfile.bio || "No bio added yet."}
                  </p>
                )}

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-600">{currentProfile.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <GraduationCap className="h-4 w-4 text-slate-400" />
                    {editing ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={draft.major || ""}
                          onChange={(event) =>
                            updateField("major", event.target.value)
                          }
                          placeholder="Major"
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                        />
                        <input
                          type="text"
                          value={draft.year || ""}
                          onChange={(event) =>
                            updateField("year", event.target.value)
                          }
                          placeholder="Year"
                          className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                        />
                      </div>
                    ) : (
                      <span className="text-slate-600">
                        {currentProfile.major || "Major not added"} &middot;{" "}
                        {currentProfile.year || "Year not added"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <DollarSign className="h-4 w-4 text-slate-400" />
                    {editing ? (
                      <input
                        type="text"
                        value={draft.budget || ""}
                        onChange={(event) =>
                          updateField("budget", event.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                      />
                    ) : (
                      <span className="text-slate-600">
                        Budget: {currentProfile.budget || "Not added"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    {editing ? (
                      <input
                        type="text"
                        value={draft.moveIn || ""}
                        onChange={(event) =>
                          updateField("moveIn", event.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                      />
                    ) : (
                      <span className="text-slate-600">
                        Move-in: {currentProfile.moveIn || "Not added"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {editing ? (
                      <input
                        type="text"
                        value={draft.location || ""}
                        onChange={(event) =>
                          updateField("location", event.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm outline-none focus:border-purple-400"
                      />
                    ) : (
                      <span className="text-slate-600">
                        {currentProfile.location || "Preferred area not added"}
                      </span>
                    )}
                  </div>
                </div>
              </section>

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
                      disabled={!editing}
                      options={sleepOptions}
                      value={lifestyle.sleepSchedule}
                      onChange={(value) =>
                        updateLifestyle("sleepSchedule", value)
                      }
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Music className="h-3.5 w-3.5" /> Noise Level
                    </div>
                    <TagSelect
                      disabled={!editing}
                      options={noiseOptions}
                      value={lifestyle.noiseLevel}
                      onChange={(value) => updateLifestyle("noiseLevel", value)}
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <PawPrint className="h-3.5 w-3.5" /> Pets
                    </div>
                    <TagSelect
                      disabled={!editing}
                      options={petOptions}
                      value={lifestyle.pets}
                      onChange={(value) => updateLifestyle("pets", value)}
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <Cigarette className="h-3.5 w-3.5" /> Smoking
                    </div>
                    <TagSelect
                      disabled={!editing}
                      options={smokingOptions}
                      value={lifestyle.smoking}
                      onChange={(value) => updateLifestyle("smoking", value)}
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <User className="h-3.5 w-3.5" /> Guests
                    </div>
                    <TagSelect
                      disabled={!editing}
                      options={guestOptions}
                      value={lifestyle.guests}
                      onChange={(value) => updateLifestyle("guests", value)}
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <span className="text-base leading-none">+</span> Cleanliness
                    </div>
                    <TagSelect
                      disabled={!editing}
                      options={cleanlinessOptions}
                      value={lifestyle.cleanliness}
                      onChange={(value) =>
                        updateLifestyle("cleanliness", value)
                      }
                    />
                  </div>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
