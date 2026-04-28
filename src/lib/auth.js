import { sendEmailVerification } from "firebase/auth";

export const LSU_EMAIL_DOMAIN = "@lsu.edu";

const CONTINUE_URI_ERRORS = new Set([
  "auth/invalid-continue-uri",
  "auth/unauthorized-continue-uri",
]);

export function normalizeEmail(value) {
  return value.trim().toLowerCase();
}

export function isLsuEmail(value) {
  return normalizeEmail(value).endsWith(LSU_EMAIL_DOMAIN);
}

function getVerificationRedirectUrl() {
  if (typeof window === "undefined") {
    return null;
  }

  const configuredBaseUrl = import.meta.env.VITE_AUTH_ACTION_BASE_URL;
  const url = new URL(configuredBaseUrl || window.location.href);

  if (
    url.hostname === "127.0.0.1" ||
    url.hostname === "::1" ||
    url.hostname === "[::1]" ||
    url.hostname === "0.0.0.0"
  ) {
    url.hostname = "localhost";
  }

    url.pathname = "/verify-email";
    url.search = "";
  url.hash = "";

  return url.toString();
}

export async function sendStudentVerificationEmail(user) {
  const continueUrl = getVerificationRedirectUrl();

  if (continueUrl) {
    try {
      await sendEmailVerification(user, {
        url: continueUrl,
        handleCodeInApp: true,
      });

      return {
        redirectedBackToApp: true,
      };
    } catch (error) {
      if (!CONTINUE_URI_ERRORS.has(error?.code)) {
        throw error;
      }
    }
  }

  await sendEmailVerification(user);

  return {
    redirectedBackToApp: false,
  };
}

export function getFriendlyAuthError(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "That LSU email already has an account. Try logging in instead.";
    case "auth/invalid-email":
      return "Enter a valid @lsu.edu email address.";
    case "auth/invalid-credential":
      return "That email/password combination did not work.";
    case "auth/missing-password":
      return "Enter your password to continue.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in is not enabled yet for this project.";
    case "auth/too-many-requests":
      return "Too many attempts were made. Wait a bit and try again.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/weak-password":
      return "Use a stronger password with at least 6 characters.";
    default:
      return error?.message || "Something went wrong. Please try again.";
  }
}
