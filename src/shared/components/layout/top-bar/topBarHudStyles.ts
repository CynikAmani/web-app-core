import { cn } from "@/shared/utils/cn";

/** Shared chrome shell — top-bar triggers and their flyouts use the same aura. */
export const topBarHudShellBase = cn(
  "relative overflow-hidden rounded-[10px]",
  "border border-foreground/[0.07] bg-background/35 backdrop-blur-md",
  "transition-all duration-300 ease-out",
);

export const topBarHudShellGlow =
  "shadow-[0_0_24px_-8px_rgba(139,92,246,0.4)]";

export const topBarHudShellGradient = cn(
  "before:pointer-events-none before:absolute before:inset-0",
  "before:bg-[radial-gradient(circle_at_0%_0%,rgba(167,139,250,0.12),transparent_65%)]",
  "before:transition-opacity before:duration-300",
);

export const topBarHudShellAccent =
  "pointer-events-none absolute inset-y-1 left-0 w-px bg-gradient-to-b from-transparent via-violet-400/30 to-transparent";

export const topBarHudTriggerStates = cn(
  "hover:border-violet-400/25 hover:bg-background/55 hover:shadow-[0_0_24px_-8px_rgba(139,92,246,0.4)]",
  "active:scale-[0.98]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/30",
  "data-[state=open]:border-violet-400/30 data-[state=open]:bg-background/60",
  "data-[state=open]:shadow-[0_0_24px_-8px_rgba(139,92,246,0.4)]",
  "before:opacity-0 group-hover:before:opacity-100 group-data-[state=open]:before:opacity-100",
);

export const topBarHudFlyoutSurface = cn(
  topBarHudShellBase,
  topBarHudShellGradient,
  topBarHudShellGlow,
  "border-violet-400/30 bg-background/60 ring-0 before:opacity-100",
);

export const topBarHudAccentVisible = cn(
  topBarHudShellAccent,
  "opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-data-[state=open]:opacity-100",
);
