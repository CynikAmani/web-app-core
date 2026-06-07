"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, X } from "lucide-react";
import { isRouteActive } from "@/shared/components/layout/utils/nav.utils";
import { useAppNavigation } from "@/shared/hooks/useAppNavigation";
import { cn } from "@/shared/utils/cn";

export function MobileBottomNav() {
  const pathname = usePathname();
  const navItems = useAppNavigation();
  const [moreOpen, setMoreOpen] = useState(false);

  const { dockItems, overflowItems } = useMemo(() => {
    const dock = navItems.filter((item) => item.showInMobileDock !== false);
    const overflow = navItems.filter((item) => item.showInMobileDock === false);
    return { dockItems: dock, overflowItems: overflow };
  }, [navItems]);

  const isOverflowActive = overflowItems.some((item) =>
    isRouteActive(pathname, item.href),
  );

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMoreOpen(false)}
          aria-hidden
        />
      )}

      {moreOpen && overflowItems.length > 0 && (
        <div className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 overflow-hidden rounded-2xl border border-border/40 bg-background/95 shadow-2xl shadow-black/10 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between border-b border-border/40 px-4 py-3">
            <p className="text-sm font-semibold tracking-tight">More</p>
            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-zinc-500/10 hover:text-foreground"
              aria-label="Close menu"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          <ul className="grid grid-cols-2 gap-2 p-3">
            {overflowItems.map((item) => {
              const Icon = item.icon;
              const isActive = isRouteActive(pathname, item.href);
              const label = item.mobileLabel ?? item.label;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex h-12 flex-col items-center justify-center gap-1 rounded-xl border transition-all duration-200 active:scale-95",
                      isActive
                        ? "border-brand/30 bg-brand/10 text-brand"
                        : "border-transparent bg-zinc-500/5 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                    <span className="max-w-full truncate px-2 text-[11px] font-medium">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/40 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <ul className="flex h-[4.75rem] items-stretch px-1">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive = isRouteActive(pathname, item.href);
            const label = item.mobileLabel ?? item.label;

            return (
              <li key={item.href} className="min-w-0 flex-1">
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="relative flex h-full flex-col items-center justify-center gap-1 px-1 transition-transform duration-200 active:scale-95"
                >
                  {isActive && (
                    <span
                      className="absolute inset-x-3 top-1.5 h-0.5 rounded-full bg-brand"
                      aria-hidden
                    />
                  )}

                  <span
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-2xl transition-all duration-200",
                      isActive
                        ? "bg-brand/12 text-brand shadow-sm shadow-brand/10"
                        : "text-muted-foreground",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>

                  <span
                    className={cn(
                      "max-w-full truncate text-[10px] font-semibold leading-none tracking-tight",
                      isActive ? "text-brand" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}

          {overflowItems.length > 0 && (
            <li className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setMoreOpen((open) => !open)}
                aria-expanded={moreOpen}
                aria-label="More navigation options"
                className="relative flex h-full w-full flex-col items-center justify-center gap-1 px-1 transition-transform duration-200 active:scale-95"
              >
                {(isOverflowActive || moreOpen) && (
                  <span
                    className="absolute inset-x-3 top-1.5 h-0.5 rounded-full bg-brand"
                    aria-hidden
                  />
                )}

                <span
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-2xl transition-all duration-200",
                    isOverflowActive || moreOpen
                      ? "bg-brand/12 text-brand shadow-sm shadow-brand/10"
                      : "text-muted-foreground",
                  )}
                >
                  <LayoutGrid className="size-5" aria-hidden />
                </span>

                <span
                  className={cn(
                    "text-[10px] font-semibold leading-none tracking-tight",
                    isOverflowActive || moreOpen
                      ? "text-brand"
                      : "text-muted-foreground",
                  )}
                >
                  More
                </span>
              </button>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
}
