"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MailCheck, RefreshCw, ShieldCheck } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  authGhostLinkClass,
  authPrimaryButtonLgClass,
} from "@/core/auth/components/auth-form.styles";
import {
  MAX_RESENDS,
  type PasswordResetWizardApi,
} from "@/core/auth/hooks/usePasswordResetWizard";
import { PASSWORD_RESET_PIN_LENGTH } from "@/core/auth/types/password-reset.types";
import { OtpInput } from "./OtpInput";
import { ResetCountdown } from "./ResetCountdown";

/** Frontend-owned copy — never reveals whether the account exists. */
const GENERIC_SENT_MESSAGE =
  "If an account matches that identity, a verification code has been sent to its registered email.";

function secondsUntil(target: number | null): number {
  if (target === null) return 0;
  return Math.max(0, Math.ceil((target - Date.now()) / 1_000));
}

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** Ticks once per second until the target timestamp is reached. */
function useResendCooldown(target: number | null): number {
  const [remaining, setRemaining] = useState(() => secondsUntil(target));

  useEffect(() => {
    setRemaining(secondsUntil(target));
    if (target === null) return;

    const interval = window.setInterval(() => {
      const next = secondsUntil(target);
      setRemaining(next);
      if (next <= 0) window.clearInterval(interval);
    }, 1_000);

    return () => window.clearInterval(interval);
  }, [target]);

  return remaining;
}

interface StepVerifyProps {
  wizard: PasswordResetWizardApi;
}

export function StepVerify({ wizard }: StepVerifyProps) {
  const {
    identity,
    pin,
    setPin,
    expiresAt,
    isPending,
    isExpired,
    error,
    errorNonce,
    autoSubmitArmed,
    resendCount,
    resendAvailableAt,
    markExpired,
    submitVerify,
    resendCode,
    backToRequest,
  } = wizard;

  const isComplete = pin.length === PASSWORD_RESET_PIN_LENGTH;
  const showManualVerify = !autoSubmitArmed && !isExpired;

  const resendCooldown = useResendCooldown(resendAvailableAt);
  const isResendExhausted = resendCount >= MAX_RESENDS;
  const isResendCoolingDown = !isResendExhausted && resendCooldown > 0;

  return (
    <div className="space-y-6">
      <div
        className="flex items-start gap-3 rounded-lg border border-brand/15 bg-brand/6 px-3.5 py-3 dark:border-brand/25 dark:bg-brand/10"
        role="status"
      >
        <MailCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
        <div className="space-y-0.5">
          <p className="text-sm leading-relaxed text-foreground/90">
            {GENERIC_SENT_MESSAGE}
          </p>
          <p className={cn("truncate text-xs", ui.typography.text.muted)}>
            Requested for{" "}
            <span className="font-medium text-foreground/80">{identity}</span>
          </p>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div
              className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
              role="alert"
            >
              {error}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        <OtpInput
          value={pin}
          onChange={setPin}
          disabled={isPending || isExpired}
          hasError={Boolean(error)}
          errorNonce={errorNonce}
        />

        <div className="flex items-center justify-between gap-3">
          {expiresAt !== null && (
            <ResetCountdown expiresAt={expiresAt} onExpire={markExpired} />
          )}
          {isResendExhausted ? (
            <span
              className={cn("text-xs font-medium", ui.typography.text.muted)}
              role="status"
            >
              Resend limit reached
            </span>
          ) : (
            <button
              type="button"
              onClick={() => void resendCode()}
              className={cn(
                authGhostLinkClass,
                "gap-1.5",
                isResendCoolingDown && "text-muted-foreground hover:bg-transparent hover:text-muted-foreground",
              )}
              disabled={isPending || isResendCoolingDown}
            >
              <RefreshCw
                className={cn("size-3.5", isPending && "animate-spin")}
                aria-hidden
              />
              {isResendCoolingDown ? (
                <span className="tabular-nums">
                  Resend in {formatClock(resendCooldown)}
                </span>
              ) : (
                "Resend code"
              )}
            </button>
          )}
        </div>

        {isExpired && (
          <p className="text-sm leading-relaxed text-destructive" role="alert">
            {isResendExhausted
              ? "That code has expired and the resend limit was reached. Start over with your email or username to try again."
              : "That code has expired. Request a new one to continue."}
          </p>
        )}
      </div>

      {/* Auto-submit handles the happy path; after a failure we hand control back. */}
      {showManualVerify && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          type="button"
          onClick={() => void submitVerify()}
          className={cn(authPrimaryButtonLgClass, "w-full")}
          disabled={isPending || !isComplete}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Verifying...
            </>
          ) : (
            <>
              <ShieldCheck className="size-4" aria-hidden />
              Verify code
            </>
          )}
        </motion.button>
      )}

      {!showManualVerify && isPending && (
        <div
          className={cn(
            "flex h-11 items-center justify-center gap-2 text-sm",
            ui.typography.text.secondary,
          )}
          role="status"
        >
          <Loader2 className="size-4 animate-spin text-brand" aria-hidden />
          Verifying code...
        </div>
      )}

      <p
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-1.5 text-center text-sm",
          ui.typography.text.secondary,
        )}
      >
        <span>Wrong account?</span>
        <button
          type="button"
          onClick={backToRequest}
          className={authGhostLinkClass}
          disabled={isPending}
        >
          Use a different email or username
        </button>
      </p>
    </div>
  );
}
