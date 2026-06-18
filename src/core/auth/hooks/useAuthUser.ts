"use client";

import { useMemo } from "react";
import { useAuthStore } from "@/core/auth/store/auth.store";

/**
 * Reactive snapshot of the signed-in user, roles, and permissions.
 * Single React entry point for identity data — other hooks (e.g. useRBAC) build on this.
 */
export function useAuthUser() {
  const user = useAuthStore((state) => state.user);

  return useMemo(
    () => ({
      user,
      userId: user?.userId ?? null,
      hasPassword: user?.hasPassword ?? false,
      roles: user?.roles ?? [],
      permissions: user?.permissions ?? [],
    }),
    [user],
  );
}
