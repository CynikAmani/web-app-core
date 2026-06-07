import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

/** Secondary auth control — deep surface in dark mode for clear contrast against the card. */
export const authSurfaceButtonClass = cn(
  ui.compose.button("outline", "md"),
  "border-border/70 bg-muted/35 text-foreground hover:bg-muted/55",
  "dark:border-border/45 dark:bg-background dark:text-foreground dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] dark:hover:bg-background/90 dark:hover:ring-1 dark:hover:ring-border/50",
);

/** Primary auth CTA — brand with elevated dark-mode depth. */
export const authPrimaryButtonClass = cn(
  ui.compose.button("brand", "md"),
  "shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/30",
  "dark:shadow-brand/15 dark:hover:shadow-brand/25",
);

export const authPrimaryButtonLgClass = cn(
  ui.compose.button("brand", "lg"),
  "shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/30",
  "dark:shadow-brand/15 dark:hover:shadow-brand/25",
);

/** Inline footer link-style control. */
export const authGhostLinkClass = cn(
  ui.compose.button("ghost", "sm"),
  "inline-flex h-auto px-1.5 py-0 font-semibold text-brand hover:bg-brand/10 hover:text-brand",
  "dark:hover:bg-brand/15",
);

/** Auth inputs — deeper fill in dark mode. */
export const authInputDarkClass =
  "dark:bg-background dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]";

export const authInputSurfaceClass = cn(
  "bg-background/60 shadow-inner shadow-black/3",
  authInputDarkClass,
);

/** For PasswordInput wrapper — applies surface tokens to the inner input. */
export const authPasswordInputClass =
  "[&_input]:h-11 [&_input]:bg-background/60 [&_input]:shadow-inner [&_input]:shadow-black/3 dark:[&_input]:bg-background dark:[&_input]:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]";
