"use client";

import type { ReactNode } from "react";
import { AccessFallbackView } from "@/core/auth/components/AccessFallbackView";
import { useRBAC } from "@/core/auth/hooks/useRBAC";
import type { AppPermission } from "@/core/auth/permissions/permissions.types";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface PermissionGuardProps {
  /** The specific system permission required to view the nested section */
  permission: AppPermission;
  /** UI layout blocks, components, or grids to show upon valid authentication */
  children: ReactNode;
  /** Optional fallback UI to display if the user lacks access */
  fallback?: ReactNode;
  /**
   * When true, render the inline access panel for page-level guards.
   * Defaults to false so chrome controls (e.g. notification bell) stay hidden.
   */
  showAccessFallback?: boolean;
  /** Human-readable workspace name for permission-denied messaging */
  featureLabel?: string;
}

export function PermissionGuard({
  permission,
  children,
  fallback,
  showAccessFallback = false,
  featureLabel,
}: PermissionGuardProps) {
  const { hasPermission } = useRBAC();

  if (!hasPermission(permission)) {
    if (fallback !== undefined) {
      return <>{fallback}</>;
    }

    if (showAccessFallback) {
      return (
        <div className={cn(ui.layout.flex.center, "min-h-[50vh] px-4 py-10")}>
          <AccessFallbackView
            variant="permission_denied"
            layout="inline"
            feature={featureLabel}
          />
        </div>
      );
    }

    return null;
  }

  return <>{children}</>;
}
