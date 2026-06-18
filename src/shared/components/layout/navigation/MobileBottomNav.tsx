"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { isRouteActive } from "@/shared/components/layout/utils/nav.utils";
import { MobileNavMoreSheet } from "@/shared/components/layout/navigation/MobileNavMoreSheet";
import { useAppNavigation } from "@/shared/hooks/useAppNavigation";
import { useScrollDirection } from "@/shared/hooks/useScrollDirection";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import type { NavItem } from "@/shared/config/navigation.config";

const MARKER_SPRING = { type: "spring" as const, stiffness: 480, damping: 34 };

function MobileDockActiveMarker() {
  return (
    <>
      <motion.span
        layoutId="mobile-dock-active"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[1.125rem]",
          "bg-brand/11 ring-1 ring-brand/22",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.62),0_4px_14px_-6px_hsl(var(--brand)/0.55)]",
          "dark:bg-brand/16 dark:ring-brand/32 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_6px_18px_-8px_hsl(var(--brand)/0.45)]",
        )}
        transition={MARKER_SPRING}
      />
      <motion.span
        layoutId="mobile-dock-active-specular"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[1.125rem]",
          "bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,255,255,0.55),transparent_62%)]",
          "dark:bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,255,255,0.16),transparent_65%)]",
        )}
        transition={MARKER_SPRING}
      />
      <motion.span
        layoutId="mobile-dock-brand-glow"
        className="pointer-events-none absolute -inset-x-0.5 -bottom-2 h-5 rounded-full bg-brand/30 blur-lg dark:bg-brand/25"
        transition={MARKER_SPRING}
      />
      <motion.span
        layoutId="mobile-dock-active-arc"
        className="pointer-events-none absolute -top-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px_hsl(var(--brand)/0.85)]"
        transition={MARKER_SPRING}
      />
    </>
  );
}

function MobileDockIconShell({
  isActive,
  children,
}: {
  isActive: boolean;
  children: ReactNode;
}) {
  return (
    <span className="relative flex size-9 shrink-0 items-center justify-center">
      {isActive ? <MobileDockActiveMarker /> : null}
      <span className="relative">{children}</span>
    </span>
  );
}

function MoreDockButton({
  isActive,
  isOpen,
  onToggle,
}: {
  isActive: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const highlighted = isActive || isOpen;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label="Open workspace menu"
      className="relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 pt-1 active:scale-95"
    >
      <MobileDockIconShell isActive={highlighted}>
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-xl transition-colors duration-200",
            highlighted ? "text-brand" : "text-muted-foreground",
          )}
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="grid grid-cols-2 gap-[3px]"
            aria-hidden
          >
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={cn(
                  "size-[5px] rounded-full",
                  highlighted ? "bg-brand" : "bg-current",
                )}
              />
            ))}
          </motion.span>
        </span>
      </MobileDockIconShell>

      <span
        className={cn(
          "w-full truncate px-0.5 text-center text-[10px] font-medium leading-none tracking-tight",
          highlighted ? "font-semibold text-brand" : "text-muted-foreground",
        )}
      >
        More
      </span>
    </button>
  );
}

function DockLink({
  item,
  isActive,
}: {
  item: NavItem;
  isActive: boolean;
}) {
  const Icon = item.icon;
  const label = item.mobileLabel ?? item.label;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className="relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 pt-1 active:scale-95"
    >
      <MobileDockIconShell isActive={isActive}>
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-xl transition-colors duration-200",
            isActive ? "text-brand" : "text-muted-foreground",
          )}
        >
          <Icon
            className={cn(
              "size-[1.35rem] transition-transform duration-200",
              isActive && "scale-110",
            )}
            strokeWidth={isActive ? 2.25 : 1.75}
            aria-hidden
          />
        </span>
      </MobileDockIconShell>

      <span
        className={cn(
          "w-full truncate px-0.5 text-center text-[10px] font-medium leading-none tracking-tight transition-colors",
          isActive ? "font-semibold text-brand" : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </Link>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const navItems = useAppNavigation();
  /** Path where "More" was opened — auto-closes when route changes without an effect. */
  const [moreAnchorPath, setMoreAnchorPath] = useState<string | null>(null);
  const moreOpen = moreAnchorPath !== null && moreAnchorPath === pathname;

  const { dockItems, overflowItems } = useMemo(() => {
    const dock = navItems.filter((item) => item.showInMobileDock !== false);
    const overflow = navItems.filter((item) => item.showInMobileDock === false);
    return { dockItems: dock, overflowItems: overflow };
  }, [navItems]);

  const isOverflowActive = overflowItems.some((item) =>
    isRouteActive(pathname, item.href),
  );

  const { isNavVisible } = useScrollDirection({
    threshold: 12,
    topOffset: 20,
    disabled: moreOpen,
  });

  const isBarVisible = moreOpen || isNavVisible;

  return (
    <>
      <MobileNavMoreSheet
        open={moreOpen}
        items={overflowItems}
        onClose={() => setMoreAnchorPath(null)}
      />

      <motion.div
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden"
        initial={false}
        animate={{
          y: isBarVisible ? 0 : "calc(100% + 1rem)",
          opacity: isBarVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 36 }}
      >
        <nav
          aria-label="Mobile navigation"
          className={cn(
            "relative overflow-hidden rounded-[1.75rem]",
            ui.glass.fill,
            ui.glass.innerFrame,
            "shadow-[0_12px_40px_-16px_rgba(0,0,0,0.35)]",
            "dark:shadow-[0_16px_48px_-20px_rgba(0,0,0,0.65)]",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0",
              ui.glass.specular,
            )}
          />

          {/* Brand hairline */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-brand/50 to-transparent"
          />

          <LayoutGroup id="mobile-dock">
            <ul className="relative flex h-15 items-stretch px-1.5">
              {dockItems.map((item) => (
                <li key={item.href} className="flex min-w-0 flex-1">
                  <DockLink
                    item={item}
                    isActive={isRouteActive(pathname, item.href)}
                  />
                </li>
              ))}

              {overflowItems.length > 0 ? (
                <li className="flex min-w-0 flex-1">
                  <MoreDockButton
                    isActive={isOverflowActive}
                    isOpen={moreOpen}
                    onToggle={() =>
                      setMoreAnchorPath((current) =>
                        current === pathname ? null : pathname,
                      )
                    }
                  />
                </li>
              ) : null}
            </ul>
          </LayoutGroup>
        </nav>
      </motion.div>
    </>
  );
}
