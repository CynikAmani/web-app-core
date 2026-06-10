"use client";

import { useState } from "react";
import { Check, KeyRound, Loader2, Lock, X } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  authPasswordInputClass,
  authPrimaryButtonLgClass,
} from "@/core/auth/components/auth-form.styles";
import { PasswordInput } from "@/core/auth/components/PasswordInput";
import { PasswordStrengthBar } from "@/core/auth/components/PasswordStrengthBar";
import { usePasswordValidation } from "@/core/auth/hooks/usePasswordValidation";
import type { PasswordResetWizardApi } from "@/core/auth/hooks/usePasswordResetWizard";

interface StepConfirmProps {
  wizard: PasswordResetWizardApi;
}

export function StepConfirm({ wizard }: StepConfirmProps) {
  const { submitConfirm, isPending, error } = wizard;

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { isValid } = usePasswordValidation(newPassword);
  const isMatch = confirmPassword.length > 0 && newPassword === confirmPassword;
  const showMismatch = confirmPassword.length > 0 && !isMatch;
  const canSubmit = isValid && isMatch && !isPending;

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    void submitConfirm(newPassword);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error && (
        <div
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label
            htmlFor="reset-new-password"
            className="text-[0.8125rem] font-medium"
          >
            New password
          </Label>
          <div className="group relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-brand"
              aria-hidden
            />
            <PasswordInput
              id="reset-new-password"
              autoComplete="new-password"
              className={cn(authPasswordInputClass, "[&_input]:pl-10")}
              value={newPassword}
              onChange={setNewPassword}
              required
              disabled={isPending}
            />
          </div>
          <PasswordStrengthBar password={newPassword} className="pt-2" />
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="reset-confirm-password"
            className="text-[0.8125rem] font-medium"
          >
            Confirm new password
          </Label>
          <div className="group relative">
            <KeyRound
              className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-brand"
              aria-hidden
            />
            <PasswordInput
              id="reset-confirm-password"
              autoComplete="new-password"
              className={cn(authPasswordInputClass, "[&_input]:pl-10")}
              value={confirmPassword}
              onChange={setConfirmPassword}
              required
              disabled={isPending}
            />
          </div>

          {confirmPassword.length > 0 && (
            <p
              className={cn(
                "flex items-center gap-1.5 pt-1 text-xs font-medium transition-colors duration-200",
                isMatch ? "text-emerald-600 dark:text-emerald-400" : "text-destructive",
              )}
              aria-live="polite"
            >
              {isMatch ? (
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              ) : (
                <X className="size-3.5" strokeWidth={3} aria-hidden />
              )}
              {isMatch ? "Passwords match" : "Passwords do not match"}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className={cn(authPrimaryButtonLgClass, "w-full")}
        disabled={!canSubmit || showMismatch}
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Updating password...
          </>
        ) : (
          "Update password"
        )}
      </button>

      <p className={cn("text-center text-xs leading-relaxed", ui.typography.text.muted)}>
        Updating your password will sign you out of all active sessions.
      </p>
    </form>
  );
}
