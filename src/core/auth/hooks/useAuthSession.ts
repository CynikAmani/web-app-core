"use client";

import { useAuthStore } from "@/core/auth/store/auth.store";

/**
 * Read-only session snapshot for guards and layout shells.
 */
export function useAuthSession() {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const sessionLoading = useAuthStore((state) => state.isLoading);

  const isAuthenticated = Boolean(user?.userId && accessToken);
  const isLoading = !hasHydrated || sessionLoading;

  return {
    user,
    accessToken,
    refreshToken,
    hasHydrated,
    isLoading,
    isAuthenticated,
  };
}
