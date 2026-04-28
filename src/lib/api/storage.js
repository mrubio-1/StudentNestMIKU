const STORAGE_PREFIX = "studentnest";

function canUseStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

export function readStoredValue(key, fallback) {
  if (!canUseStorage()) {
    return structuredClone(fallback);
  }

  try {
    const storedValue = window.localStorage.getItem(`${STORAGE_PREFIX}:${key}`);
    return storedValue ? JSON.parse(storedValue) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

export function writeStoredValue(key, value) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(value));
}

export function removeStoredValue(key) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(`${STORAGE_PREFIX}:${key}`);
}
