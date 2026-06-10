"use client";

import { Plus, RotateCw, ShieldOff } from "lucide-react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ActionButton } from "@/shared/components/ui/action-button";
import { ui } from "@/shared/config/uiClasses";
import { RoleCard } from "@/features/role-management/components/RoleCard";
import { RoleListSkeleton } from "@/features/role-management/components/RoleListSkeleton";
import type { RoleSummary } from "@/features/role-management/types";

interface RoleListPanelProps {
  roles: RoleSummary[];
  isLoading: boolean;
  error: string | null;
  selectedRoleId: number | null;
  onSelectRole: (roleId: number) => void;
  onCreateRole: () => void;
  onRetry: () => void;
}

/** Master pane — the registry of system roles plus the create entry point. */
export function RoleListPanel({
  roles,
  isLoading,
  error,
  selectedRoleId,
  onSelectRole,
  onCreateRole,
  onRetry,
}: RoleListPanelProps) {
  return (
    <aside className="flex h-full min-h-0 flex-col gap-3">
      <header className={`${ui.layout.flex.between} shrink-0`}>
        <div className="flex items-baseline gap-2">
          <h2 className={ui.typography.heading.sm}>System Roles</h2>
          {!isLoading && !error ? (
            <span className={ui.compose.badge("default", "tabular-nums")}>
              {roles.length}
            </span>
          ) : null}
        </div>

        <ActionButton
          permission={PERMISSIONS.ROLES.CREATE}
          variant="glass"
          size="sm"
          onClick={onCreateRole}
          className="border-[0.5px] border-brand/40 dark:border-brand/30"
        >
          <Plus className="size-3.5" aria-hidden />
          New Role
        </ActionButton>
      </header>

      {isLoading ? (
        <RoleListSkeleton />
      ) : error ? (
        <div
          className={ui.compose.card(
            "lg",
            "flex flex-col items-center gap-3 border-dashed text-center",
          )}
        >
          <ShieldOff className="size-8 text-destructive/70" aria-hidden />
          <p className="text-sm text-muted-foreground">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className={ui.compose.button("outline", "sm")}
          >
            <RotateCw className="size-3.5" aria-hidden />
            Retry
          </button>
        </div>
      ) : roles.length === 0 ? (
        <div
          className={ui.compose.card(
            "lg",
            "flex flex-col items-center gap-2 border-dashed bg-transparent py-12 text-center",
          )}
        >
          <p className="text-sm font-medium text-foreground">No roles yet</p>
          <p className="text-xs text-muted-foreground">
            Provision your first global system role to begin shaping access.
          </p>
        </div>
      ) : (
        <div className="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <div className="flex flex-col gap-3 pb-1">
            {roles.map((role) => (
              <RoleCard
                key={role.roleId}
                role={role}
                isSelected={role.roleId === selectedRoleId}
                onSelect={onSelectRole}
              />
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
