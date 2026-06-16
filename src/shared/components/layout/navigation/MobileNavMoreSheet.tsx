"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Sparkles, X } from "lucide-react";
import type { NavItem } from "@/shared/config/navigation.config";
import {
  groupNavItems,
  isRouteActive,
} from "@/shared/components/layout/utils/nav.utils";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface MobileNavMoreSheetProps {
  open: boolean;
  items: NavItem[];
  onClose: () => void;
}

export function MobileNavMoreSheet({
  open,
  items,
  onClose,
}: MobileNavMoreSheetProps) {
  const pathname = usePathname();
  const groups = groupNavItems(items);

  return (
    <AnimatePresence>
      {open && items.length > 0 ? (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md lg:hidden"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="More navigation"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-[60] flex max-h-[78dvh] flex-col lg:hidden",
              "rounded-t-[2rem] border border-white/20 bg-background/85 shadow-[0_-32px_80px_-24px_rgba(0,0,0,0.45)] backdrop-blur-2xl",
              "dark:border-white/10 dark:bg-background/80",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-[2rem]",
                ui.glass.specular,
              )}
            />

            {/* Drag handle + header */}
            <div className="relative shrink-0 px-6 pt-3 pb-4">
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-foreground/15" />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-2xl",
                      ui.glass.fill,
                      ui.glass.innerFrame,
                      "text-brand",
                    )}
                  >
                    <Sparkles className="size-4.5" strokeWidth={2} aria-hidden />
                  </span>
                  <div className="flex flex-col gap-0.5 pt-0.5">
                    <h2 className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
                      Workspace
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Every route, grouped for your role.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className={cn(
                    ui.compose.glassButton("sm", "size-9 rounded-full px-0"),
                  )}
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            </div>

            {/* Grouped routes */}
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex flex-col gap-6">
                {groups.map(({ group, label, items: groupItems }) => (
                  <section key={group} aria-label={label}>
                    <h3 className="mb-3 px-1 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground/70 uppercase">
                      {label}
                    </h3>

                    <ul className="flex flex-col gap-2">
                      {groupItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = isRouteActive(pathname, item.href);
                        const displayLabel = item.mobileLabel ?? item.label;

                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={onClose}
                              aria-current={isActive ? "page" : undefined}
                              className={cn(
                                "group relative flex items-center gap-3.5 overflow-hidden rounded-2xl px-3.5 py-3",
                                "transition-transform duration-200 active:scale-[0.98]",
                                isActive
                                  ? "text-foreground"
                                  : "text-muted-foreground hover:text-foreground",
                              )}
                            >
                              {isActive ? (
                                <>
                                  <span
                                    aria-hidden
                                    className={cn(
                                      "pointer-events-none absolute inset-0",
                                      ui.glass.fill,
                                    )}
                                  />
                                  <span
                                    aria-hidden
                                    className={cn(
                                      "pointer-events-none absolute inset-0",
                                      ui.glass.specular,
                                    )}
                                  />
                                  <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-brand shadow-[0_0_12px_hsl(var(--brand)/0.55)]"
                                  />
                                </>
                              ) : (
                                <span
                                  aria-hidden
                                  className={cn(
                                    "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100",
                                    ui.glass.hoverWash,
                                  )}
                                />
                              )}

                              <span
                                className={cn(
                                  "relative flex size-10 shrink-0 items-center justify-center rounded-xl",
                                  isActive
                                    ? "bg-brand/15 text-brand ring-1 ring-brand/25"
                                    : "bg-muted/60 text-muted-foreground ring-1 ring-border/50 group-hover:bg-muted",
                                )}
                              >
                                <Icon className="size-[18px]" aria-hidden />
                              </span>

                              <span className="relative min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "block truncate text-sm tracking-tight",
                                    isActive && "font-semibold",
                                  )}
                                >
                                  {displayLabel}
                                </span>
                                {item.label !== displayLabel ? (
                                  <span className="block truncate text-[11px] text-muted-foreground/70">
                                    {item.label}
                                  </span>
                                ) : null}
                              </span>

                              <ChevronRight
                                aria-hidden
                                className={cn(
                                  "relative size-4 shrink-0 transition-transform duration-200",
                                  isActive
                                    ? "text-brand"
                                    : "text-muted-foreground/40 group-hover:translate-x-0.5 group-hover:text-muted-foreground",
                                )}
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
