"use client";

import { useMemo } from "react";
import { useAuthStore } from "@/core/auth/store/auth.store";
import { RBACService } from "@/core/auth/services/rbac.service";

/**
 * Reactive RBAC for components. All checks delegate to {@link RBACService}
 * so logic stays in one place and always reads the latest store snapshot.
 */
export function useRBAC() {
  const user = useAuthStore((state) => state.user);

  return useMemo(
    () => ({
      roles: RBACService.getRoles(),
      permissions: RBACService.getPermissions(),
      hasRole: RBACService.hasRole,
      hasPermission: RBACService.hasPermission,
      hasAnyRole: RBACService.hasAnyRole,
      hasAnyPermission: RBACService.hasAnyPermission,
    }),
    [user],
  );
}
