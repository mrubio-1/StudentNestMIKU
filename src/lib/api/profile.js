import mockProfiles from "../../data/mockProfiles";
import { request } from "./client";
import { USE_MOCK_API } from "./config";
import { readStoredValue, writeStoredValue } from "./storage";

const PROFILE_STORAGE_KEY = "profiles";

function getInitialProfiles() {
  return Object.fromEntries(
    mockProfiles
      .filter((profile) => profile.id !== "me")
      .map((profile) => [String(profile.id), structuredClone(profile)]),
  );
}

function loadProfiles() {
  return readStoredValue(PROFILE_STORAGE_KEY, getInitialProfiles());
}

function saveProfiles(profiles) {
  writeStoredValue(PROFILE_STORAGE_KEY, profiles);
}

function getDisplayName(authUser, profileId) {
  return (
    authUser?.displayName ||
    authUser?.email?.split("@")[0] ||
    (profileId === "me" ? "" : "LSU student")
  );
}

function buildFallbackProfile(profileId, authUser) {
  return {
    id: String(profileId),
    displayName: getDisplayName(authUser, profileId),
    email: authUser?.email || "student@lsu.edu",
    major: "",
    year: "",
    bio: "",
    budget: "",
    moveIn: "",
    location: "",
    lifestyle: {
      sleepSchedule: "",
      noiseLevel: "",
      pets: "",
      smoking: "",
      guests: "",
      cleanliness: "",
    },
    completedOnboarding: false,
  };
}

function mergeAuthFields(profile, authUser, profileId) {
  if (!authUser) {
    return profile;
  }

  const isSelf =
    profileId === "me" || profileId === authUser.uid || profile.id === authUser.uid;

  if (!isSelf) {
    return profile;
  }

  return {
    ...profile,
    id: authUser.uid,
    displayName: authUser.displayName || profile.displayName,
    email: authUser.email || profile.email,
  };
}

export async function getProfile(profileId, authUser) {
  if (USE_MOCK_API) {
    const profileStore = loadProfiles();
    const storedProfile =
      profileStore[String(profileId)] ||
      (profileId === authUser?.uid ? profileStore.me : null) ||
      buildFallbackProfile(profileId, authUser);

    return mergeAuthFields(structuredClone(storedProfile), authUser, profileId);
  }

  const target = profileId === "me" ? "me" : profileId;
  const payload = await request(`/profiles/${target}`);
  return payload;
}

export async function updateMyProfile(nextProfile, authUser) {
  if (USE_MOCK_API) {
    const profileStore = loadProfiles();
    const profileId = authUser?.uid || "me";
    const stored =
      profileStore[String(profileId)] ||
      profileStore.me ||
      buildFallbackProfile(profileId, authUser);
    const merged = mergeAuthFields(
      {
        ...stored,
        ...nextProfile,
        lifestyle: {
          ...stored.lifestyle,
          ...nextProfile.lifestyle,
        },
      },
      authUser,
      profileId,
    );

    profileStore[String(merged.id)] = structuredClone(merged);
    profileStore.me = structuredClone(merged);
    saveProfiles(profileStore);
    return merged;
  }

  return request("/profiles/me", {
    method: "PUT",
    body: nextProfile,
  });
}

export async function createInitialProfile(authUser, displayName) {
  const initialProfile = {
    ...buildFallbackProfile(authUser?.uid || "me", authUser),
    id: authUser?.uid || "me",
    displayName: displayName.trim(),
    email: authUser?.email || "",
  };

  if (USE_MOCK_API) {
    const profileStore = loadProfiles();
    profileStore[String(initialProfile.id)] = structuredClone(initialProfile);
    profileStore.me = structuredClone(initialProfile);
    saveProfiles(profileStore);
    return initialProfile;
  }

  return request("/profiles/me", {
    method: "PUT",
    body: initialProfile,
  });
}

export function isProfileComplete(profile) {
  if (!profile) {
    return false;
  }

  const lifestyle = profile.lifestyle || {};
  const requiredFields = [
    profile.displayName,
    profile.major,
    profile.year,
    profile.budget,
    profile.moveIn,
    profile.location,
    lifestyle.sleepSchedule,
    lifestyle.noiseLevel,
    lifestyle.cleanliness,
  ];

  return Boolean(profile.completedOnboarding && requiredFields.every(Boolean));
}
