"use client";

import { motion } from "framer-motion";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";

const STATUS_TABS: Array<{
  value: ManagedUserListStatus;
  label: string;
}> = [
  { value: ManagedUserListStatus.ACTIVE, label: "Active" },
  { value: ManagedUserListStatus.BLOCKED, label: "Deactivated" },
  { value: ManagedUserListStatus.DELETED, label: "Deleted" },
];

interface StatusFilterTabsProps {
  value: ManagedUserListStatus;
  counts: Partial<Record<ManagedUserListStatus, number>>;
  onChange: (status: ManagedUserListStatus) => void;
}

export function StatusFilterTabs({
  value,
  counts,
  onChange,
}: StatusFilterTabsProps) {
  return (
    <div
      className={cn(
        "inline-flex w-full rounded-full border border-border/80 bg-muted/40 p-1",
        "sm:w-auto",
        "dark:border-white/10 dark:bg-zinc-950/80",
      )}
      role="tablist"
      aria-label="Filter users by account status"
    >
      {STATUS_TABS.map((tab) => {
        const isActive = tab.value === value;
        const count = counts[tab.value];

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={cn(
              "relative flex-1 rounded-full px-3 py-2 sm:flex-initial sm:min-w-[6.5rem] sm:py-1.5",
              "text-xs font-medium transition-colors duration-200",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground/80",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="managed-user-status-pill"
                className={cn(
                  "absolute inset-0 rounded-full",
                  ui.glass.fill,
                  ui.glass.innerFrame,
                  "shadow-sm",
                )}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                aria-hidden
              />
            ) : null}

            <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
              {tab.label}
              {count != null ? (
                <span
                  className={cn(
                    ui.compose.badge("default", "h-4 min-w-4 px-1 tabular-nums"),
                    isActive && "bg-foreground/10 text-foreground",
                  )}
                >
                  {count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
