"use client";

import { useMemo } from "react";
import { useAuthSession, useRBAC } from "@/core/auth";
import { NAV_ITEMS } from "@/shared/config/navigation.config";

export function useAppNavigation() {
  const { isAuthenticated } = useAuthSession();
  const { hasRole } = useRBAC();

  return useMemo(
    () =>
      NAV_ITEMS.filter((item) => {
        if (!isAuthenticated) return false;

        if (item.allowedRoles === "*") return true;

        return item.allowedRoles.some((role) => hasRole(role));
      }),
    [isAuthenticated, hasRole],
  );
}
