"use client";

import { ChevronRight } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import type { RoleSummary } from "@/features/role-management/types";

interface RoleCardProps {
  role: RoleSummary;
  isSelected: boolean;
  onSelect: (roleId: number) => void;
}

/** Glassmorphic, selectable role tile for the master list. */
export function RoleCard({ role, isSelected, onSelect }: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(role.roleId)}
      aria-pressed={isSelected}
      className={cn(
        ui.compose.glassSurface("group w-full p-4 text-left"),
        ui.interactive.focus,
        "cursor-pointer transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.99]",
        isSelected &&
          "border-brand/60 ring-1 ring-brand/50 shadow-[0_8px_24px_-12px_hsl(var(--brand)/0.45)] dark:border-brand/50",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          ui.glass.specular,
          "opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          isSelected && "opacity-100",
        )}
      />

      <span className="relative flex items-start justify-between gap-3">
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200",
                isSelected ? "bg-brand" : "bg-muted-foreground/30",
              )}
            />
            <span className="truncate text-sm font-semibold tracking-tight text-foreground">
              {role.name}
            </span>
          </span>

          <span className="w-fit rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-muted-foreground">
            {role.key}
          </span>

          {role.description ? (
            <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {role.description}
            </span>
          ) : null}
        </span>

        <ChevronRight
          aria-hidden
          className={cn(
            "mt-0.5 size-4 shrink-0 text-muted-foreground/50 transition-all duration-200",
            "group-hover:translate-x-0.5 group-hover:text-foreground",
            isSelected && "text-brand group-hover:text-brand",
          )}
        />
      </span>
    </button>
  );
}
