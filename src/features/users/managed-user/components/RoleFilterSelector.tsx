"use client";

import { useMemo, useState } from "react";
import { ChevronsUpDown, Search, X } from "lucide-react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { getRoleChipClass } from "@/features/users/managed-user/utils/role-chip.util";
import type { RoleSummary } from "@/features/role-management/types";

interface RoleFilterSelectorProps {
  roles: RoleSummary[];
  selectedRoleIds: number[];
  onToggleRole: (roleId: number) => void;
  onClear: () => void;
  isLoading?: boolean;
}

export function RoleFilterSelector({
  roles,
  selectedRoleIds,
  onToggleRole,
  onClear,
  isLoading = false,
}: RoleFilterSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selectedRoles = useMemo(
    () => roles.filter((role) => selectedRoleIds.includes(role.roleId)),
    [roles, selectedRoleIds],
  );

  const filteredRoles = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return roles;
    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(trimmed) ||
        role.key.toLowerCase().includes(trimmed),
    );
  }, [query, roles]);

  return (
    <div className="flex min-w-0 flex-col gap-2 sm:w-52">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            disabled={isLoading}
            className={cn(
              ui.compose.glassSurface(
                "flex h-9 w-full items-center justify-between gap-2 px-3 text-sm",
              ),
              "border-border/60 bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
              "disabled:cursor-not-allowed disabled:opacity-50",
            )}
            aria-label="Filter by roles"
          >
            <span className="truncate text-left">
              {selectedRoles.length === 0
                ? "All roles"
                : `${selectedRoles.length} selected`}
            </span>
            <ChevronsUpDown className="size-3.5 shrink-0 opacity-50" aria-hidden />
          </button>
        </PopoverTrigger>

        <PopoverContent align="start" className="w-72 p-2">
          <div className="relative mb-2">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground/60"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search roles…"
              className={cn(
                ui.compose.input(),
                "h-8 bg-transparent pl-8 text-sm dark:bg-input/20",
              )}
            />
          </div>

          <div className="max-h-56 space-y-1 overflow-y-auto">
            {filteredRoles.length === 0 ? (
              <p className="px-2 py-4 text-center text-sm text-muted-foreground">
                No roles found.
              </p>
            ) : (
              filteredRoles.map((role) => {
                const isSelected = selectedRoleIds.includes(role.roleId);
                return (
                  <label
                    key={role.roleId}
                    className={cn(
                      "flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2",
                      "hover:bg-muted/50 dark:hover:bg-white/[0.04]",
                    )}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => onToggleRole(role.roleId)}
                      className="mt-0.5"
                      aria-label={`Filter by ${role.name}`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">
                        {role.name}
                      </span>
                      <span className="block truncate font-mono text-[10px] text-muted-foreground">
                        {role.key}
                      </span>
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </PopoverContent>
      </Popover>

      {selectedRoles.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {selectedRoles.map((role) => (
            <button
              key={role.roleId}
              type="button"
              onClick={() => onToggleRole(role.roleId)}
              className={getRoleChipClass("gap-1 pr-1")}
              aria-label={`Remove ${role.name} filter`}
            >
              <span className="max-w-[8rem] truncate">{role.name}</span>
              <X className="size-3 opacity-60" aria-hidden />
            </button>
          ))}
          {selectedRoles.length > 1 ? (
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              Clear all
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
