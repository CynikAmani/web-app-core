"use client";

import { useGoogleOAuthCallback } from "@/core/auth/google/hooks/useGoogleOAuthCallback";
import { GoogleOAuthLoadingState } from "@/core/auth/google/components/GoogleOAuthLoadingState";

export function GoogleCallbackHandler() {
  useGoogleOAuthCallback();

  return <GoogleOAuthLoadingState />;
}
