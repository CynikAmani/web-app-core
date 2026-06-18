"use client";

import { useAuthUser } from "@/core/auth/hooks/useAuthUser";
import { UserNavAvatar } from "@/shared/components/layout/utils/UserNavAvatar";
import { cn } from "@/shared/utils/cn";

export function SidebarProfileDock() {
  const { user } = useAuthUser();

  const displayName = user?.fullname?.trim() || "Signed in user";

  return (
    <div className="mt-auto border-t border-border/30 p-3">
      <div
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border border-border/30 bg-card/30 p-2.5",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
        )}
      >
        <UserNavAvatar
          className="size-9 border border-brand/20 bg-brand/6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          fallbackTextClassName="text-xs font-semibold text-brand"
          statusDotClassName="size-2.5 border-2 border-background bg-emerald-500"
        />

        <span className="min-w-0 flex-1 truncate text-sm font-medium leading-tight text-foreground">
          {displayName}
        </span>
      </div>
    </div>
  );
}
