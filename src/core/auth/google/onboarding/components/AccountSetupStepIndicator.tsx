"use client";

import type { AccountSetupStep } from "@/core/auth/google/onboarding/types/account-setup.types";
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
    <div className="space-y-4" aria-live="polite">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            Step {current} of 2
          </p>
          <p
            key={current}
            className="animate-in fade-in slide-in-from-bottom-2 text-lg font-semibold tracking-tight text-slate-100 duration-500"
          >
            {STEP_TITLES[current - 1]}
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-brand">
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
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800"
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
