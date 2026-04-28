export const BACKEND_CONTRACT_NOTES = {
  auth: "Send Firebase ID token as Authorization: Bearer <token> on every authenticated request.",
  me: "GET /api/me returns the verified user bootstrap record used by the app.",
  listings:
    "GET /api/listings, GET /api/listings/{id}, POST /api/listings, PUT /api/listings/{id}. Filters should support query, maxPrice, bedrooms, bathrooms, moveInBy, and minSpotsLeft.",
  profile:
    "GET /api/profiles/{id} returns profile data. PUT /api/profiles/me creates or updates the authenticated user's profile, including completedOnboarding.",
  messages:
    "GET /api/conversations returns conversation summaries with messages for the current UI. POST /api/conversations/{id}/messages accepts { body, attachments }, where attachments contain name, type, size, and url.",
  reports:
    "POST /api/reports accepts { targetType, targetId, reason, details } for moderation and safety tooling.",
};
