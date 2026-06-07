"use client";

import { cn } from "@/shared/utils/cn";

interface HudNodeProps {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  pending?: boolean;
  className?: string;
  badge?: boolean;
}

export function HudNode({
  children,
  label,
  onClick,
  pending,
  className,
  badge,
}: HudNodeProps) {
  return (
    <button
      type="button"
      onClick={pending ? undefined : onClick}
      aria-label={label}
      aria-disabled={pending || undefined}
      className={cn(
        "group relative flex size-9 shrink-0 items-center justify-center sm:size-10",
        "rounded-[10px] border border-foreground/[0.07] bg-background/35 backdrop-blur-md",
        "transition-all duration-300 ease-out",
        pending
          ? "cursor-default opacity-90"
          : "hover:border-violet-400/25 hover:bg-background/55 hover:shadow-[0_0_20px_-6px_rgba(139,92,246,0.35)] active:scale-95",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[10px] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.07),transparent_55%)] before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100",
        !pending && "group-hover:before:opacity-100",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 size-2 border-l border-t border-foreground/20 transition-colors duration-300 group-hover:border-violet-400/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 size-2 border-b border-r border-foreground/20 transition-colors duration-300 group-hover:border-violet-400/40"
      />
      {children}
      {badge && (
        <span
          aria-hidden
          className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]"
        />
      )}
    </button>
  );
}
