"use client";

import type { ReactNode } from "react";
import { useRBAC } from "@/core/auth/hooks/useRBAC";
import type { AppPermission } from "@/core/auth/permissions/permissions.types";

interface PermissionGuardProps {
  /** The specific system permission required to view the nested section */
  permission: AppPermission;
  /** UI layout blocks, components, or grids to show upon valid authentication */
  children: ReactNode;
  /** Optional fallback UI to display if the user lacks access (e.g., a locked state or skeleton) */
  fallback?: ReactNode;
}

export function PermissionGuard({
  permission,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const { hasPermission } = useRBAC();

  if (!hasPermission(permission)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
