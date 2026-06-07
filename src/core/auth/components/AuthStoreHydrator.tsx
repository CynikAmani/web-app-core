"use client";

import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "@/core/auth/store/auth.store";

/**
 * Ensures the persisted auth store is rehydrated once on the client before
 * guards or session consumers evaluate authentication state.
 */
export function AuthStoreHydrator({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (useAuthStore.persist.hasHydrated()) {
      useAuthStore.setState({ hasHydrated: true });
      return;
    }

    const unsubscribe = useAuthStore.persist.onFinishHydration(() => {
      useAuthStore.setState({ hasHydrated: true, isLoading: false });
    });

    void useAuthStore.persist.rehydrate();

    return unsubscribe;
  }, []);

  return <>{children}</>;
}
