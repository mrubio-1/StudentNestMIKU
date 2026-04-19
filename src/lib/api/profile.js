import mockProfiles from "../../data/mockProfiles";
import { request } from "./client";
import { USE_MOCK_API } from "./config";

const profileStore = new Map(
  mockProfiles.map((profile) => [String(profile.id), structuredClone(profile)]),
);

function buildFallbackProfile(profileId, authUser) {
  const displayName = authUser?.displayName || "StudentNest User";
  return {
    id: String(profileId),
    displayName,
    email: authUser?.email || "student@lsu.edu",
    major: "Undeclared",
    year: "Student",
    bio: "Verified LSU student using StudentNest.",
    budget: "$600 - $900/mo",
    moveIn: "Flexible",
    location: "Baton Rouge, LA",
    lifestyle: {
      sleepSchedule: "Flexible",
      noiseLevel: "Moderate",
      pets: "No Pets",
      smoking: "Non-Smoker",
      guests: "Occasionally",
      cleanliness: "Clean",
    },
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
    const storedProfile =
      profileStore.get(String(profileId)) ||
      (profileId === authUser?.uid ? profileStore.get("me") : null) ||
      buildFallbackProfile(profileId, authUser);

    return mergeAuthFields(structuredClone(storedProfile), authUser, profileId);
  }

  const target = profileId === "me" ? "me" : profileId;
  const payload = await request(`/profiles/${target}`);
  return payload;
}

export async function updateMyProfile(nextProfile, authUser) {
  if (USE_MOCK_API) {
    const stored = buildFallbackProfile(authUser?.uid || "me", authUser);
    const merged = mergeAuthFields(
      {
        ...stored,
        ...nextProfile,
      },
      authUser,
      authUser?.uid || "me",
    );

    profileStore.set(String(merged.id), structuredClone(merged));
    profileStore.set("me", structuredClone(merged));
    return merged;
  }

  return request("/profiles/me", {
    method: "PUT",
    body: nextProfile,
  });
}
