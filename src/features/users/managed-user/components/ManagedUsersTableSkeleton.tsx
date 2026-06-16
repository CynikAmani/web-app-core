"use client";

import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

export function ManagedUsersTableSkeleton() {
  return (
    <div
      className={cn(
        ui.compose.card("md", "overflow-hidden p-0"),
        "border-border/70 bg-white dark:bg-zinc-950",
      )}
      aria-busy="true"
      aria-label="Loading users"
    >
      <div className="border-b border-border/70 px-4 py-3">
        <div className="h-3 w-32 animate-pulse rounded-full bg-muted" />
      </div>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 border-b border-border/50 px-4 py-4 last:border-b-0"
        >
          <div className="size-9 shrink-0 animate-pulse rounded-full bg-muted" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div
              className="h-3 animate-pulse rounded-full bg-muted"
              style={{ width: `${40 + index * 8}%` }}
            />
            <div className="h-2.5 w-1/2 animate-pulse rounded-full bg-muted/70" />
          </div>
          <div className="hidden h-6 w-24 animate-pulse rounded-full bg-muted md:block" />
        </div>
      ))}
    </div>
  );
}
