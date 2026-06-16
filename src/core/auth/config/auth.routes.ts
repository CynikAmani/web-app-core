export type UnauthorizedReason = "session_expired" | "sign_in_required";

export type AuthView = "signin" | "signup";

export const AUTH_PATH = "/auth";
export const UNAUTHORIZED_PATH = "/auth/unauthorized";
export const PASSWORD_RESET_PATH = "/auth/password-reset";
export const ACCOUNT_SETUP_PATH = "/auth/account-setup";
export const ACCOUNT_RECOVERY_PATH = "/auth/account-recovery";
export const MY_PROFILE_PATH = "/app/my-profile";
export const HOME_PATH = "/";

export function unauthorizedHref(reason?: UnauthorizedReason): string {
  if (!reason) return UNAUTHORIZED_PATH;

  const params = new URLSearchParams({ reason });
  return `${UNAUTHORIZED_PATH}?${params.toString()}`;
}

export function accountSetupHref(userId: string, token: string): string {
  const params = new URLSearchParams({ token });
  return `${ACCOUNT_SETUP_PATH}/${encodeURIComponent(userId)}?${params.toString()}`;
}

export function accountRecoveryHref(userId: string, token: string): string {
  const params = new URLSearchParams({ token });
  return `${ACCOUNT_RECOVERY_PATH}/${encodeURIComponent(userId)}?${params.toString()}`;
}

type ReadonlyURLSearchParams = Pick<URLSearchParams, "get" | "toString">;

export function parseAuthView(mode: string | null | undefined): AuthView {
  return mode === "signup" ? "signup" : "signin";
}

export function authHref(view: AuthView = "signin"): string {
  return view === "signup" ? `${AUTH_PATH}?mode=signup` : AUTH_PATH;
}

export function authViewFromSearchParams(
  params: URLSearchParams | ReadonlyURLSearchParams,
): AuthView {
  return parseAuthView(params.get("mode"));
}

export function parseUnauthorizedReason(
  value: string | null | undefined,
): UnauthorizedReason | null {
  if (value === "session_expired" || value === "sign_in_required") {
    return value;
  }
  return null;
}

export function unauthorizedReasonFromSearchParams(
  params: URLSearchParams | ReadonlyURLSearchParams,
): UnauthorizedReason | null {
  return parseUnauthorizedReason(params.get("reason"));
}
