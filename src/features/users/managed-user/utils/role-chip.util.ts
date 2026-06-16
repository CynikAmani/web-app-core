import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

/** Neutral, system-consistent role chip — no per-role color noise. */
export function getRoleChipClass(className?: string): string {
  return cn(
    ui.compose.badge("default"),
    "max-w-full truncate border border-border/70 bg-muted/25 font-normal text-foreground",
    className,
  );
}
