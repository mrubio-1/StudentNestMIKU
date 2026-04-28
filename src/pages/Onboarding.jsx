import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Home, UserRound } from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";
import { getProfile, updateMyProfile } from "../lib/api/profile";

const lifestyleFields = [
  {
    key: "sleepSchedule",
    label: "Sleep schedule",
    options: ["Early Bird", "Night Owl", "Flexible"],
  },
  {
    key: "noiseLevel",
    label: "Noise level",
    options: ["Quiet", "Moderate", "Social"],
  },
  {
    key: "cleanliness",
    label: "Cleanliness",
    options: ["Very Clean", "Clean", "Relaxed"],
  },
  {
    key: "pets",
    label: "Pets",
    options: ["No Pets", "Has Pets", "Pet Friendly"],
  },
];

function buildDraft(profile, user) {
  return {
    displayName: profile?.displayName || user?.displayName || "",
    major: profile?.major || "",
    year: profile?.year || "",
    budget: profile?.budget || "",
    moveIn: profile?.moveIn || "",
    location: profile?.location || "Baton Rouge, LA",
    bio: profile?.bio || "",
    lifestyle: {
      sleepSchedule: profile?.lifestyle?.sleepSchedule || "",
      noiseLevel: profile?.lifestyle?.noiseLevel || "",
      cleanliness: profile?.lifestyle?.cleanliness || "",
      pets: profile?.lifestyle?.pets || "",
      smoking: profile?.lifestyle?.smoking || "Non-Smoker",
      guests: profile?.lifestyle?.guests || "Occasionally",
    },
  };
}

export default function Onboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const profile = await getProfile("me", user);

      if (active) {
        setDraft(buildDraft(profile, user));
      }
    }

    if (user) {
      void loadProfile();
    }

    return () => {
      active = false;
    };
  }, [user]);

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

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const requiredFields = [
      draft.displayName,
      draft.major,
      draft.year,
      draft.budget,
      draft.moveIn,
      draft.location,
      draft.lifestyle.sleepSchedule,
      draft.lifestyle.noiseLevel,
      draft.lifestyle.cleanliness,
    ];

    if (requiredFields.some((field) => !field?.trim())) {
      setError("Fill out the required fields before continuing.");
      return;
    }

    setSaving(true);

    try {
      await updateMyProfile(
        {
          ...draft,
          completedOnboarding: true,
        },
        user,
      );
      navigate("/dashboard", { replace: true });
    } catch (saveError) {
      setError(saveError.message || "Unable to save your profile.");
    } finally {
      setSaving(false);
    }
  }

  if (!draft) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex items-center justify-center px-6 py-32 text-sm text-slate-500">
          Loading your profile...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8">
          <div className="inline-flex rounded-2xl bg-purple-100 p-3 text-purple-700">
            <UserRound className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900">
            Finish your profile
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Add the details that help other LSU students understand your housing
            needs and roommate style.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {error ? (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Full name
              </span>
              <input
                type="text"
                value={draft.displayName}
                onChange={(event) => updateField("displayName", event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Major
              </span>
              <input
                type="text"
                value={draft.major}
                onChange={(event) => updateField("major", event.target.value)}
                placeholder="Computer Science"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Year
              </span>
              <select
                value={draft.year}
                onChange={(event) => updateField("year", event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              >
                <option value="">Select year</option>
                <option>Freshman</option>
                <option>Sophomore</option>
                <option>Junior</option>
                <option>Senior</option>
                <option>Graduate Student</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Monthly budget
              </span>
              <input
                type="text"
                value={draft.budget}
                onChange={(event) => updateField("budget", event.target.value)}
                placeholder="$700 - $950"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Move-in date
              </span>
              <input
                type="date"
                value={draft.moveIn}
                onChange={(event) => updateField("moveIn", event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Preferred area
              </span>
              <input
                type="text"
                value={draft.location}
                onChange={(event) => updateField("location", event.target.value)}
                placeholder="Tigerland, South Campus, Downtown"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </label>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {lifestyleFields.map((field) => (
              <div key={field.key}>
                <span className="mb-3 block text-sm font-semibold text-slate-700">
                  {field.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {field.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateLifestyle(field.key, option)}
                      className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                        draft.lifestyle[field.key] === option
                          ? "bg-purple-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-purple-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <label className="mt-8 block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              About you
            </span>
            <textarea
              rows={4}
              value={draft.bio}
              onChange={(event) => updateField("bio", event.target.value)}
              placeholder="Tell future roommates what kind of living situation you are looking for."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base leading-7 outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {saving ? "Saving profile..." : "Start using StudentNest"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
          <Home className="h-4 w-4" />
          You can update these details from your profile later.
        </div>
      </main>
    </div>
  );
}
