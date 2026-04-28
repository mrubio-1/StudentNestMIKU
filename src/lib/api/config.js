function normalizeApiBaseUrl(value) {
  const baseUrl = (value || "http://localhost:8080").replace(/\/$/, "");

  return baseUrl.endsWith("/api") ? baseUrl : `${baseUrl}/api`;
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL);
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === "true";
