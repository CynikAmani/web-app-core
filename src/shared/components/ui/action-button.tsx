"use client";

import type { ButtonHTMLAttributes } from "react";
import { useRBAC } from "@/core/auth";
import type { AppPermission } from "@/core/auth/permissions/permissions.types";
import {
  ui,
  type ButtonSize,
  type ButtonVariant,
} from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Explicit application permission required to render this button */
  permission: AppPermission;
  /** UI Token Variant mapping */
  variant?: ButtonVariant;
  /** UI Token Size mapping */
  size?: ButtonSize;
}

export function ActionButton({
  permission,
  variant = "brand",
  size = "md",
  className,
  children,
  disabled,
  ...props
}: ActionButtonProps) {
  const { hasPermission } = useRBAC();

  if (!hasPermission(permission)) return null;

  // Merge via cn so caller overrides win over variant token classes.
  const computedClasses = cn(ui.compose.button(variant, size), className);

  return (
    <button className={computedClasses} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
