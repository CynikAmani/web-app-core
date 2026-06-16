"use client";

import { LogOut, MoreHorizontal } from "lucide-react";
import { useAuthMutation } from "@/core/auth/hooks/useAuthMutation";
import { useAuthUser } from "@/core/auth/hooks/useAuthUser";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import {
  formatRoleLabel,
} from "@/shared/components/layout/utils/user-display.utils";
import { UserNavAvatar } from "@/shared/components/layout/utils/UserNavAvatar";
import { cn } from "@/shared/utils/cn";

export function SidebarProfileDock() {
  const { user, roles } = useAuthUser();
  const { logout, isPending } = useAuthMutation();

  const displayName = user?.fullname?.trim() || "Signed in user";
  const primaryRole = roles[0] ? formatRoleLabel(roles[0]) : "Member";

  return (
    <div className="mt-auto border-t border-border/30 p-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              "group flex w-full items-center gap-3 rounded-xl border border-border/30 bg-card/30 p-2.5 text-left outline-none",
              "transition-all duration-200 ease-out hover:border-border/50 hover:bg-card/50 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]",
              "focus-visible:ring-2 focus-visible:ring-brand/30",
            )}
          >
            <UserNavAvatar
              className="size-9 border border-brand/20 bg-brand/[0.06] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
              fallbackTextClassName="text-xs font-semibold text-brand"
              statusDotClassName="size-2.5 border-2 border-background bg-emerald-500"
            />

            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium leading-tight text-foreground">
                {displayName}
              </span>
              <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground">
                {primaryRole}
              </span>
            </span>

            <MoreHorizontal
              className="size-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-foreground"
              aria-hidden
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent side="top" align="start" className="w-56">
          <div className="px-2 py-1.5">
            <p className="truncate text-sm font-medium">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">{primaryRole}</p>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            disabled={isPending}
            onClick={() => void logout()}
          >
            <LogOut className="size-4" aria-hidden />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
