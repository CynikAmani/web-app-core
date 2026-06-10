export type AuthView = "signin" | "signup";

export const AUTH_PATH = "/auth";
export const UNAUTHORIZED_PATH = "/auth/unauthorized";
export const PASSWORD_RESET_PATH = "/auth/password-reset";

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
