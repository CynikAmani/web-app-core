"use client";

import type { SignUpStep } from "@/core/auth/types/auth.types";
import { cn } from "@/shared/utils/cn";

const STEP_TITLES = ["Profile", "Contact Info", "Credentials"] as const;

interface StepIndicatorProps {
  current: SignUpStep;
}

export function StepIndicator({ current }: StepIndicatorProps) {
  const isFinalStep = current === 3;
  const progressPercent = Math.round((current / 3) * 100);

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Step {current} of 3
          </p>
          <p
            key={current}
            className="animate-in fade-in slide-in-from-bottom-2 text-[17px] font-semibold tracking-tight text-foreground duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          >
            {STEP_TITLES[current - 1]}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 text-sm font-semibold tabular-nums transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isFinalStep ? "text-emerald-600 dark:text-emerald-400" : "text-brand",
          )}
        >
          {progressPercent}%
        </span>
      </div>

      <div
        className="flex gap-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={3}
        aria-valuenow={current}
        aria-label={`Registration progress, step ${current} of 3`}
      >
        {([1, 2, 3] as const).map((stepNum) => {
          const isFilled = stepNum <= current;
          const isPast = stepNum < current;
          const isActive = stepNum === current;

          return (
            <div
              key={stepNum}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted/80"
            >
              <div
                className={cn(
                  "auth-step-segment-fill absolute inset-y-0 left-0 rounded-full",
                  isPast && "bg-brand",
                  isActive && !isFinalStep && "bg-brand auth-step-glow-brand",
                  isActive && isFinalStep && "bg-linear-to-r from-brand to-emerald-500 auth-step-glow-emerald",
                  isPast && isFinalStep && stepNum < 3 && "bg-brand",
                )}
                style={{
                  width: isFilled ? "100%" : "0%",
                  transitionDelay: `${(stepNum - 1) * 90}ms`,
                }}
              />
              {isActive && (
                <span
                  className={cn(
                    "auth-step-head absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-white",
                    isFinalStep ? "auth-step-glow-emerald" : "auth-step-glow-brand",
                  )}
                  style={{ left: isFilled ? "calc(100% - 4px)" : "0%" }}
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
