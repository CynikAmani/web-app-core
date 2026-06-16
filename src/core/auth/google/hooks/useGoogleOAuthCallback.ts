"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  OAUTH_ACCOUNT_SETUP_PATH,
  OAUTH_DASHBOARD_PATH,
  authLoginHref,
} from "@/core/auth/google/config/google-oauth.config";
import { googleOAuthService } from "@/core/auth/google/services/google-oauth.service";
import { isProfileIncomplete } from "@/core/auth/utils/profile-completion.util";
import { useAuthStore } from "@/core/auth/store/auth.store";

export function useGoogleOAuthCallback(): void {
  const router = useRouter();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    let cancelled = false;

    async function recoverSession() {
      try {
        useAuthStore.getState().clearAuth();
        const data = await googleOAuthService.recoverSession();

        if (cancelled) return;

        useAuthStore.getState().setAuth(data);

        if (isProfileIncomplete(data.user)) {
          router.replace(OAUTH_ACCOUNT_SETUP_PATH);
          return;
        }

        router.replace(OAUTH_DASHBOARD_PATH);
      } catch {
        if (cancelled) return;
        router.replace(authLoginHref("oauth_failed"));
      }
    }

    void recoverSession();

    return () => {
      cancelled = true;
    };
  }, [router]);
}
