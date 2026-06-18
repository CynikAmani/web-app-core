import type { UnauthorizedReason } from "@/core/auth/config/auth.routes";

export type AccessFallbackVariant =
  | "auto"
  | UnauthorizedReason
  | "permission_denied";

export interface AccessFallbackCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export const SESSION_ACCESS_COPY: Record<UnauthorizedReason, AccessFallbackCopy> =
  {
    sign_in_required: {
      eyebrow: "Authentication",
      title: "Sign in to continue",
      description:
        "This page is reserved for signed-in users. Sign in with your credentials to pick up where you left off.",
    },
    session_expired: {
      eyebrow: "Session ended",
      title: "Your session has expired",
      description:
        "For your security, we signed you out after a period of inactivity. Sign in again to continue.",
    },
  };

export function permissionDeniedCopy(feature?: string): AccessFallbackCopy {
  if (feature) {
    return {
      eyebrow: "Unavailable",
      title: `${feature} isn't available on your account`,
      description:
        "You're signed in, but this area isn't open to your account at the moment.",
    };
  }

  return {
    eyebrow: "Unavailable",
    title: "This area isn't available to you",
    description:
      "You're signed in, but this part of the platform isn't open to your account right now.",
  };
}
