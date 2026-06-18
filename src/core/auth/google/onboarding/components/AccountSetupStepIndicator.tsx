"use client";

import type { AccountSetupStep } from "@/core/auth/google/onboarding/types/account-setup.types";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

const STEP_TITLES = ["Personal details", "Security"] as const;

interface AccountSetupStepIndicatorProps {
  current: AccountSetupStep;
}

export function AccountSetupStepIndicator({
  current,
}: AccountSetupStepIndicatorProps) {
  const progressPercent = Math.round((current / 2) * 100);

  return (
    <div className={ui.layout.stack.md} aria-live="polite">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.24em]",
              ui.typography.text.secondary,
            )}
          >
            Step {current} of 2
          </p>
          <p
            key={current}
            className={cn(
              "animate-in fade-in slide-in-from-bottom-2 text-lg font-semibold tracking-tight duration-500",
              ui.typography.text.primary,
            )}
          >
            {STEP_TITLES[current - 1]}
          </p>
        </div>
        <span className={cn("shrink-0 text-sm font-semibold tabular-nums", ui.typography.text.brand)}>
          {progressPercent}%
        </span>
      </div>

      <div
        className="flex gap-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={2}
        aria-valuenow={current}
        aria-label={`Account setup progress, step ${current} of 2`}
      >
        {([1, 2] as const).map((stepNum) => {
          const isFilled = stepNum <= current;
          const isActive = stepNum === current;

          return (
            <div
              key={stepNum}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
            >
              <div
                className={cn(
                  "absolute inset-y-0 left-0 rounded-full bg-brand transition-all duration-500 ease-out",
                  isActive && "shadow-[0_0_12px_hsl(var(--brand)/0.45)]",
                )}
                style={{ width: isFilled ? "100%" : "0%" }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
