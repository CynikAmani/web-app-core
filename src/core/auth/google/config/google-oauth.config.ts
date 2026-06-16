export const GOOGLE_OAUTH_SESSION_PATH = "/auth/session";
export const GOOGLE_OAUTH_START_PATH = "/auth/google";

export const AUTH_CALLBACK_PATH = "/auth/callback";
export const AUTH_LOGIN_PATH = "/auth/login";

export const OAUTH_DASHBOARD_PATH = "/app/dashboard";
export const OAUTH_ACCOUNT_SETUP_PATH = "/auth/account-setup";

/** @deprecated Use OAUTH_ACCOUNT_SETUP_PATH */
export const OAUTH_PROFILE_PATH = OAUTH_ACCOUNT_SETUP_PATH;

export { OAUTH_PENDING_NATIONAL_ID } from "@/core/auth/utils/profile-completion.util";
export const OAUTH_FAILED_ERROR = "oauth_failed";

function requireApiBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!value) {
    throw new Error("NEXT_PUBLIC_API_URL is required.");
  }

  return value;
}

export function buildGoogleOAuthStartUrl(): string {
  const baseUrl = requireApiBaseUrl();
  const origin =
    typeof window !== "undefined" ? window.location.origin : "";

  return `${baseUrl}${GOOGLE_OAUTH_START_PATH}?origin=${encodeURIComponent(origin)}`;
}

export function authLoginHref(error?: string): string {
  if (!error) return AUTH_LOGIN_PATH;

  const params = new URLSearchParams({ error });
  return `${AUTH_LOGIN_PATH}?${params.toString()}`;
}
