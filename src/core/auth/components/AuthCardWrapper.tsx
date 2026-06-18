import type { ReactNode } from "react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AuthCardWrapperProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export function AuthCardWrapper({
  eyebrow = "Get started",
  title,
  description,
  children,
  className,
}: AuthCardWrapperProps) {
  return (
    <div
      className={cn(
        "w-full animate-in fade-in slide-in-from-bottom-3 duration-500",
        className,
      )}
    >
      <div className="relative rounded-2xl bg-linear-to-b from-zinc-200/60 via-zinc-200/40 to-zinc-200/20 p-px shadow-[0_8px_40px_-12px_rgba(0,0,0,0.04)] dark:from-brand/25 dark:via-border/40 dark:to-border/20 dark:shadow-[0_8px_40px_-12px_hsl(var(--brand)/0.20)]">
        <div className="overflow-hidden rounded-[calc(var(--radius-2xl)-1px)] bg-card/90 backdrop-blur-xl">
          <div
            className="h-px w-full bg-linear-to-r from-transparent via-brand/15 to-transparent dark:via-brand/50"
            aria-hidden
          />

          <div className="p-6 sm:p-7">
            <header className="mb-7 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {eyebrow}
              </p>
              <h1 className={ui.typography.heading.lg}>{title}</h1>
              <p className={cn("max-w-[32ch] text-sm leading-relaxed", ui.typography.text.secondary)}>
                {description}
              </p>
            </header>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
