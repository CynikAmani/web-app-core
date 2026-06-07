"use client";

import { UserRound } from "lucide-react";
import { useAuthUser } from "@/core/auth/hooks/useAuthUser";
import {
  formatRoleLabel,
  getInitials,
} from "@/shared/components/layout/utils/user-display.utils";
import { cn } from "@/shared/utils/cn";

export function ProfileHudNode() {
  const { user, roles } = useAuthUser();
  const displayName = user?.fullname?.trim() || "Operator";
  const primaryRole = roles[0] ? formatRoleLabel(roles[0]) : "Member";

  return (
    <button
      type="button"
      aria-label="Profile — controls coming soon"
      className={cn(
        "group relative flex h-9 max-w-[11rem] shrink-0 items-center gap-2 overflow-hidden rounded-[10px] sm:h-10 sm:max-w-[13rem]",
        "border border-foreground/[0.07] bg-background/35 px-1.5 backdrop-blur-md sm:px-2",
        "transition-all duration-300 ease-out",
        "hover:border-violet-400/25 hover:bg-background/55 hover:shadow-[0_0_24px_-8px_rgba(139,92,246,0.4)]",
        "active:scale-[0.98]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0%_0%,rgba(167,139,250,0.12),transparent_65%)] before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-1 left-0 w-px bg-gradient-to-b from-transparent via-violet-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-[10px] font-semibold text-foreground sm:size-8 sm:text-[11px]">
        {user ? (
          getInitials(displayName)
        ) : (
          <UserRound className="size-3.5 text-muted-foreground" aria-hidden />
        )}
        <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full border border-background bg-violet-400/90" />
      </span>

      <span className="hidden min-w-0 flex-1 text-left md:block">
        <span className="block truncate text-xs font-medium leading-tight text-foreground">
          {displayName}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[9px] uppercase leading-tight tracking-[0.14em] text-muted-foreground/55">
          {primaryRole}
        </span>
      </span>
    </button>
  );
}
