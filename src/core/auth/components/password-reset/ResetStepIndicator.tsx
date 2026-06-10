"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import type { PasswordResetStep } from "@/core/auth/types/password-reset.types";

const STEP_META: Record<
  PasswordResetStep,
  { index: 1 | 2 | 3; title: string }
> = {
  request: { index: 1, title: "Identify" },
  verify: { index: 2, title: "Verify" },
  confirm: { index: 3, title: "Secure" },
  success: { index: 3, title: "Done" },
};

interface ResetStepIndicatorProps {
  step: PasswordResetStep;
}

export function ResetStepIndicator({ step }: ResetStepIndicatorProps) {
  const { index, title } = STEP_META[step];
  const isComplete = step === "success";

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Step {index} of 3
          </p>
          <p
            key={title}
            className="animate-in fade-in slide-in-from-bottom-2 text-[15px] font-semibold tracking-tight text-foreground duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          >
            {title}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 text-sm font-semibold tabular-nums transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isComplete ? "text-emerald-600 dark:text-emerald-400" : "text-brand",
          )}
        >
          {isComplete ? 100 : Math.round((index / 3) * 100)}%
        </span>
      </div>

      <div
        className="flex gap-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={3}
        aria-valuenow={index}
        aria-label={`Password reset progress, step ${index} of 3`}
      >
        {([1, 2, 3] as const).map((segment) => {
          const isFilled = segment < index || (segment === index && isComplete);
          const isActive = segment === index && !isComplete;

          return (
            <div
              key={segment}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted/80"
            >
              <motion.div
                initial={false}
                animate={{
                  width: isFilled ? "100%" : isActive ? "55%" : "0%",
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.32, 0.72, 0, 1],
                  delay: (segment - 1) * 0.07,
                }}
                className={cn(
                  "absolute inset-y-0 left-0 rounded-full",
                  isComplete
                    ? "bg-linear-to-r from-brand to-emerald-500"
                    : "bg-brand",
                  isActive && "shadow-[0_0_12px_hsl(var(--brand)/0.55)]",
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
