"use client";

import Link from "next/link";
import { Loader2, LogOut, UserRound } from "lucide-react";
import { useAuthMutation } from "@/core/auth/hooks/useAuthMutation";
import { useAuthUser } from "@/core/auth/hooks/useAuthUser";
import { UserNavAvatar } from "@/shared/components/layout/utils/UserNavAvatar";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { cn } from "@/shared/utils/cn";
import {
  topBarHudAccentVisible,
  topBarHudFlyoutSurface,
  topBarHudShellAccent,
  topBarHudShellBase,
  topBarHudShellGradient,
  topBarHudTriggerStates,
} from "@/shared/components/layout/top-bar/topBarHudStyles";

const PROFILE_PATH = "/app/my-profile";

export function ProfileHudNode() {
  const { user } = useAuthUser();
  const { logout, isPending } = useAuthMutation();

  const displayName = user?.fullname?.trim() || "Operator";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className={cn(
            "group flex h-9 max-w-44 shrink-0 cursor-pointer items-center gap-2 px-2 sm:h-10 sm:max-w-52 sm:px-2.5",
            topBarHudShellBase,
            topBarHudShellGradient,
            topBarHudTriggerStates,
          )}
        >
          <span aria-hidden className={cn(topBarHudAccentVisible)} />

          <UserNavAvatar
            className="relative z-10 size-7 border border-foreground/10 bg-foreground/4 sm:size-8"
            fallbackTextClassName="text-[10px] font-semibold sm:text-[11px]"
            statusDotClassName="size-2 bg-violet-400/90"
          />

          <span className="relative z-10 hidden min-w-0 flex-1 truncate text-left text-xs font-medium text-foreground sm:text-sm md:block">
            {displayName}
          </span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className={cn(
          topBarHudFlyoutSurface,
          "z-50 min-w-(--radix-dropdown-menu-trigger-width) w-(--radix-dropdown-menu-trigger-width) max-w-52",
          "p-1.5",
          "origin-(--radix-dropdown-menu-content-transform-origin)",
          "data-[side=bottom]:slide-in-from-top-2",
        )}
      >
        <span aria-hidden className={cn(topBarHudShellAccent, "opacity-100")} />

        <div className="relative z-10 space-y-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-full cursor-pointer justify-start gap-2 px-2.5 font-medium"
            asChild
          >
            <Link href={PROFILE_PATH}>
              <UserRound className="size-4 shrink-0" aria-hidden />
              <span className="truncate">My Profile</span>
            </Link>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isPending}
            onClick={() => void logout()}
            className={cn(
              "h-9 w-full cursor-pointer justify-start gap-2 px-2.5 font-medium",
              "text-destructive hover:bg-destructive/10 hover:text-destructive",
              "focus-visible:ring-destructive/30",
            )}
          >
            {isPending ? (
              <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden />
            ) : (
              <LogOut className="size-4 shrink-0" aria-hidden />
            )}
            <span className="truncate">
              {isPending ? "Signing out…" : "Logout"}
            </span>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
