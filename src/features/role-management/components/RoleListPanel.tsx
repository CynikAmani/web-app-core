"use client";

import { useMemo, useState } from "react";
import { Plus, RotateCw, Search, ShieldOff, X } from "lucide-react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ActionButton } from "@/shared/components/ui/action-button";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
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
  const [query, setQuery] = useState("");

  const filteredRoles = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return roles;
    return roles.filter((role) =>
      role.name.toLowerCase().includes(trimmed),
    );
  }, [roles, query]);

  const isSearching = query.trim().length > 0;
  const showList = !isLoading && !error && roles.length > 0;

  return (
    <aside className="flex h-full min-h-0 flex-col gap-3">
      <header className={`${ui.layout.flex.between} shrink-0`}>
        <div className="flex items-baseline gap-2">
          <h2 className={ui.typography.heading.sm}>System Roles</h2>
          {!isLoading && !error ? (
            <span className={ui.compose.badge("default", "tabular-nums")}>
              {isSearching ? `${filteredRoles.length}/${roles.length}` : roles.length}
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

      {showList ? (
        <div className="relative shrink-0">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground/60"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by role name…"
            aria-label="Search roles by name"
            className={cn(
              ui.compose.glassSurface("h-9 w-full pl-9 pr-9 text-sm"),
              "text-foreground placeholder:text-muted-foreground/50 outline-none",
              "focus-visible:ring-2 focus-visible:ring-ring/30",
            )}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className={cn(
                "absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1",
                "text-muted-foreground/60 transition-colors hover:text-foreground",
              )}
            >
              <X className="size-3.5" aria-hidden />
            </button>
          ) : null}
        </div>
      ) : null}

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
          {filteredRoles.length === 0 ? (
            <div
              className={ui.compose.card(
                "md",
                "flex flex-col items-center gap-2 border-dashed bg-transparent py-10 text-center",
              )}
            >
              <Search className="size-6 text-muted-foreground/40" aria-hidden />
              <p className="text-sm font-medium text-foreground">No matches</p>
              <p className="text-xs text-muted-foreground">
                No role named &ldquo;{query.trim()}&rdquo;. Try a different search.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pb-1">
              {filteredRoles.map((role) => (
                <RoleCard
                  key={role.roleId}
                  role={role}
                  isSelected={role.roleId === selectedRoleId}
                  onSelect={onSelectRole}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
