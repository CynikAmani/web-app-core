"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { NavItem } from "@/shared/config/navigation.config";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface SidebarNavLinkProps {
  item: NavItem;
  isActive: boolean;
  badgeCount?: number;
}

export function SidebarNavLink({
  item,
  isActive,
  badgeCount,
}: SidebarNavLinkProps) {
  const Icon = item.icon;
  const showUtilityHint = Boolean(item.shortcut || item.statusBadge);

  return (
    <li>
      <Link
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 outline-none transition-all duration-200 ease-out",
          "transform active:scale-[0.98]",
          isActive
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        {!isActive && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 rounded-xl opacity-0 scale-[0.98] transition-all duration-200 ease-out group-hover:opacity-100 group-hover:scale-100",
              ui.glass.hoverWash,
            )}
          />
        )}

        {isActive && (
          <>
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 rounded-xl backdrop-blur-md",
                ui.glass.fill,
              )}
            />
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 rounded-xl",
                ui.glass.specular,
              )}
            />
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-px rounded-[11px]",
                ui.glass.innerFrame,
              )}
            />
          </>
        )}

        <span className="relative flex size-[18px] shrink-0 items-center justify-center">
          {isActive && (
            <motion.span
              layoutId="sidebar-active-accent"
              className={cn(
                "absolute -left-3 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full",
                "bg-foreground/25 shadow-[0_0_8px_rgba(255,255,255,0.35)]",
                "dark:bg-white/45 dark:shadow-[0_0_10px_rgba(255,255,255,0.18)]",
              )}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          <Icon
            className={cn(
              "relative size-[18px] transition-all duration-200",
              isActive
                ? "text-foreground drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] dark:drop-shadow-none"
                : "text-muted-foreground group-hover:text-foreground",
            )}
            aria-hidden
          />
        </span>

        <span
          className={cn(
            "relative min-w-0 flex-1 truncate text-sm tracking-tight",
            isActive && "font-semibold",
          )}
        >
          {item.label}
        </span>

        {showUtilityHint && (
          <span
            className={cn(
              "relative ml-auto flex items-center gap-1.5 transition-opacity duration-200",
              isActive ? "opacity-70" : "opacity-0 group-hover:opacity-100",
            )}
          >
            {item.statusBadge && (
              <span className="rounded-md border border-border/40 bg-background/50 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-foreground/80 backdrop-blur-sm">
                {item.statusBadge}
              </span>
            )}
            {item.shortcut && (
              <kbd className="rounded-md border border-white/50 bg-white/40 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.08]">
                {item.shortcut}
              </kbd>
            )}
          </span>
        )}

        {badgeCount != null && badgeCount > 0 ? (
          <span
            className={cn(
              "relative ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5",
              "bg-violet-500 text-[10px] font-bold tabular-nums text-white",
              "shadow-[0_0_12px_rgba(139,92,246,0.45)] dark:bg-violet-500",
              showUtilityHint && "group-hover:opacity-100",
            )}
          >
            {badgeCount > 9 ? "9+" : badgeCount}
          </span>
        ) : null}
      </Link>
    </li>
  );
}
