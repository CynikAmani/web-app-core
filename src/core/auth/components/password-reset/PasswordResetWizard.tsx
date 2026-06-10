"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  usePasswordResetWizard,
  type WizardDirection,
} from "@/core/auth/hooks/usePasswordResetWizard";
import type { PasswordResetStep } from "@/core/auth/types/password-reset.types";
import { ResetStepIndicator } from "./ResetStepIndicator";
import { StepConfirm } from "./StepConfirm";
import { StepRequest } from "./StepRequest";
import { StepVerify } from "./StepVerify";
import { SuccessCheck } from "./SuccessCheck";
import { ThrottleNotice } from "./ThrottleNotice";

const STEP_COPY: Record<
  PasswordResetStep,
  { eyebrow: string; title: string; description: string }
> = {
  request: {
    eyebrow: "Account recovery",
    title: "Reset your password",
    description:
      "Tell us who you are and we'll send a verification code to your account's registered email.",
  },
  verify: {
    eyebrow: "Account recovery",
    title: "Check your inbox",
    description: "Enter the 6-digit code to confirm it's really you.",
  },
  confirm: {
    eyebrow: "Almost there",
    title: "Create a new password",
    description: "Choose a strong password you haven't used before.",
  },
  success: {
    eyebrow: "All set",
    title: "You're good to go",
    description: "Your password has been securely updated.",
  },
};

const stepVariants = {
  enter: (direction: WizardDirection) => ({
    x: direction * 56,
    opacity: 0,
    filter: "blur(6px)",
  }),
  center: { x: 0, opacity: 1, filter: "blur(0px)" },
  exit: (direction: WizardDirection) => ({
    x: direction * -56,
    opacity: 0,
    filter: "blur(6px)",
  }),
};

const stepTransition = {
  duration: 0.4,
  ease: [0.32, 0.72, 0, 1] as const,
};

export function PasswordResetWizard() {
  const wizard = usePasswordResetWizard();
  const { step, direction, isThrottled } = wizard;

  const copy = STEP_COPY[step];
  const contentKey = isThrottled ? "throttled" : step;

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="relative rounded-2xl bg-linear-to-b from-zinc-200/60 via-zinc-200/40 to-zinc-200/20 p-px shadow-[0_8px_40px_-12px_rgba(0,0,0,0.04)] dark:from-brand/25 dark:via-border/40 dark:to-border/20 dark:shadow-[0_8px_40px_-12px_hsl(var(--brand)/0.20)]">
        <div className="overflow-hidden rounded-[calc(var(--radius-2xl)-1px)] bg-card/90 backdrop-blur-xl">
          <div
            className="h-px w-full bg-linear-to-r from-transparent via-brand/15 to-transparent dark:via-brand/50"
            aria-hidden
          />

          <div className="p-6 sm:p-7">
            <div className="mb-7">
              <ResetStepIndicator step={step} />
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={contentKey}
                custom={direction}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={stepTransition}
              >
                {step !== "success" && (
                  <header className="mb-6 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                      {copy.eyebrow}
                    </p>
                    <h1 className={ui.typography.heading.lg}>{copy.title}</h1>
                    <p
                      className={cn(
                        "max-w-[32ch] text-sm leading-relaxed",
                        ui.typography.text.secondary,
                      )}
                    >
                      {copy.description}
                    </p>
                  </header>
                )}

                {isThrottled ? (
                  <ThrottleNotice />
                ) : step === "request" ? (
                  <StepRequest wizard={wizard} />
                ) : step === "verify" ? (
                  <StepVerify wizard={wizard} />
                ) : step === "confirm" ? (
                  <StepConfirm wizard={wizard} />
                ) : (
                  <SuccessCheck />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
