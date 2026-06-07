"use client";

import { useMemo } from "react";
import { RBACService } from "@/core/auth/services/rbac.service";
import { useAuthUser } from "@/core/auth/hooks/useAuthUser";

/**
 * Reactive RBAC for components. Roles and permissions are sourced once from
 * {@link useAuthUser}; checks run against that snapshot via {@link RBACService}.
 */
export function useRBAC() {
  const { roles, permissions } = useAuthUser();

  return useMemo(
    () => ({
      roles,
      permissions,
      hasRole: (role: string) => RBACService.hasRole(role, roles),
      hasPermission: (permission: string) =>
        RBACService.hasPermission(permission, permissions),
      hasAnyRole: (required: readonly string[]) =>
        RBACService.hasAnyRole(required, roles),
      hasAnyPermission: (required: readonly string[]) =>
        RBACService.hasAnyPermission(required, permissions),
    }),
    [roles, permissions],
  );
}
