"use client";

import { useEffect, useRef } from "react";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import { useAuthStore } from "@/core/auth/store/auth.store";
import { meService } from "@/features/users/me/services/me.service";

/**
 * Loads the signed-in user's avatar (and name/email) once per session
 * so chrome surfaces can render profile photos without visiting /my-profile.
 */
export function useSessionUserAvatar() {
  const { isAuthenticated, isLoading } = useAuthSession();
  const requestedRef = useRef(false);

  useEffect(() => {
    if (isLoading || !isAuthenticated || requestedRef.current) return;

    requestedRef.current = true;

    void meService
      .getProfile()
      .then((profile) => {
        useAuthStore.getState().updateUser({
          avatarUrl: profile.avatarUrl,
          fullname: profile.fullname,
          email: profile.email,
        });
      })
      .catch(() => {
        requestedRef.current = false;
      });
  }, [isAuthenticated, isLoading]);
}
