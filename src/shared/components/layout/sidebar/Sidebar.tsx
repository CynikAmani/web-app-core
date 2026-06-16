"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { LayoutGroup } from "framer-motion";
import { useRBAC } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { useNotificationsStore } from "@/features/notifications/store/notifications.store";
import { useAppNavigation } from "@/shared/hooks/useAppNavigation";
import {
  groupNavItems,
  isRouteActive,
} from "@/shared/components/layout/utils/nav.utils";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { SidebarBrandLockup } from "./SidebarBrandLockup";
import { SidebarNavLink } from "./SidebarNavLink";
import { SidebarProfileDock } from "./SidebarProfileDock";

export function Sidebar() {
  const pathname = usePathname();
  const navItems = useAppNavigation();
  const { hasPermission } = useRBAC();
  const unseenCount = useNotificationsStore((state) => state.unseen.length);
  const canReadNotifications = hasPermission(PERMISSIONS.NOTIFICATIONS.READ);

  const navGroups = useMemo(() => groupNavItems(navItems), [navItems]);

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-border/30 bg-background/50 backdrop-blur-2xl lg:flex dark:bg-background/40">
      <div
        className={cn(
          ui.layout.chrome.headerRowFlex,
          "shrink-0 overflow-visible px-4",
        )}
      >
        <SidebarBrandLockup />
      </div>

      <nav
        aria-label="Desktop navigation"
        className="flex-1 overflow-y-auto px-3 pb-4"
      >
        <LayoutGroup id="sidebar-nav">
          {navGroups.map(({ group, label, items }) => (
            <section key={group} aria-label={label}>
              <h2 className="mb-2 mt-4 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/50 first:mt-0">
                {label}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {items.map((item) => (
                  <SidebarNavLink
                    key={item.href}
                    item={item}
                    isActive={isRouteActive(pathname, item.href)}
                    badgeCount={
                      item.href === "/app/notifications" && canReadNotifications
                        ? unseenCount
                        : undefined
                    }
                  />
                ))}
              </ul>
            </section>
          ))}
        </LayoutGroup>
      </nav>

      <SidebarProfileDock />
    </aside>
  );
}
