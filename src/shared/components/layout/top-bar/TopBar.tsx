"use client";

import { Bell, Moon, Sun } from "lucide-react";
import { AuthBrandMark } from "@/core/auth/components/AuthBrandMark";
import { useTheme } from "@/core/theme/ThemeProvider";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { HudNode } from "./HudNode";
import { ProfileHudNode } from "./ProfileHudNode";

export function TopBar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 shrink-0">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[radial-gradient(ellipse_at_80%_-20%,rgba(139,92,246,0.07),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_80%_-20%,rgba(167,139,250,0.09),transparent_55%)]"
      />

      <div
        className={cn(
          ui.layout.chrome.headerRowFlex,
          "relative gap-2 overflow-visible px-3 sm:gap-3 sm:px-5 lg:px-6",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center lg:hidden">
          <div className="flex items-center overflow-visible">
            <AuthBrandMark size="shell" />
          </div>
        </div>

        <div className="hidden min-w-0 flex-1 lg:block" aria-hidden />

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <HudNode label="Notifications — coming soon" badge pending>
            <Bell className="size-[17px] text-muted-foreground" aria-hidden />
          </HudNode>

          <HudNode
            label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun
                className="size-[17px] text-muted-foreground transition-colors group-hover:text-foreground"
                aria-hidden
              />
            ) : (
              <Moon
                className="size-[17px] text-muted-foreground transition-colors group-hover:text-foreground"
                aria-hidden
              />
            )}
          </HudNode>

          <ProfileHudNode />
        </div>
      </div>

      <div
        aria-hidden
        className="h-px w-full bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
      />
      <div
        aria-hidden
        className="mx-auto h-px w-1/3 max-w-xs bg-gradient-to-r from-transparent via-violet-400/35 to-transparent"
      />
    </header>
  );
}
