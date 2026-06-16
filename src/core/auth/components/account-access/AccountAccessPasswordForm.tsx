"use client";

import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Loader2, Lock, KeyRound } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { ACCOUNT_ACCESS_COPY } from "@/core/auth/config/account-access.copy";
import {
  authPasswordInputClass,
  authPrimaryButtonLgClass,
} from "@/core/auth/components/auth-form.styles";
import { AccountAccessSuccess } from "@/core/auth/components/account-access/AccountAccessSuccess";
import { PasswordInput } from "@/core/auth/components/PasswordInput";
import { PasswordMatchHint } from "@/core/auth/components/PasswordMatchHint";
import { PasswordStrengthPanel } from "@/core/auth/components/PasswordStrengthPanel";
import { useAccountAccessPasswordForm } from "@/core/auth/hooks/useAccountAccessPasswordForm";
import { usePasswordValidation } from "@/core/auth/hooks/usePasswordValidation";
import type { AccountAccessFlow } from "@/core/auth/types/account-access.types";

interface AccountAccessPasswordFormProps {
  flow: AccountAccessFlow;
}

export function AccountAccessPasswordForm({ flow }: AccountAccessPasswordFormProps) {
  const params = useParams<{ userId: string }>();
  const searchParams = useSearchParams();

  const userId = useMemo(() => {
    const raw = params.userId;
    return typeof raw === "string" ? decodeURIComponent(raw) : "";
  }, [params.userId]);

  const token = searchParams.get("token")?.trim() ?? "";

  const copy = ACCOUNT_ACCESS_COPY[flow];

  const { initError, error, isPending, isSuccess, submitPassword } =
    useAccountAccessPasswordForm({
      userId,
      token,
      flow,
    });

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordValidation = usePasswordValidation(newPassword);
  const { isValid } = passwordValidation;
  const isMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword;
  const showMismatch = confirmPassword.length > 0 && !isMatch;
  const canSubmit =
    !initError && isValid && isMatch && !isPending && !isSuccess;

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    void submitPassword(newPassword);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="relative rounded-2xl bg-linear-to-b from-zinc-200/60 via-zinc-200/40 to-zinc-200/20 p-px shadow-[0_8px_40px_-12px_rgba(0,0,0,0.04)] dark:from-brand/25 dark:via-border/40 dark:to-border/20 dark:shadow-[0_8px_40px_-12px_hsl(var(--brand)/0.20)]">
        <div className="overflow-hidden rounded-[calc(var(--radius-2xl)-1px)] bg-card/90 backdrop-blur-xl">
          <div
            className="h-px w-full bg-linear-to-r from-transparent via-brand/15 to-transparent dark:via-brand/50"
            aria-hidden
          />

          <div className="p-6 sm:p-7">
            <header className="mb-7 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {copy.eyebrow}
              </p>
              <h1 className={ui.typography.heading.lg}>{copy.title}</h1>
              <p
                className={cn(
                  "max-w-[34ch] text-sm leading-relaxed",
                  ui.typography.text.secondary,
                )}
              >
                {copy.description}
              </p>
            </header>

            {isSuccess ? (
              <AccountAccessSuccess
                title={copy.successTitle}
                description={copy.successDescription}
              />
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                {(initError || error) && (
                  <div
                    className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
                    role="alert"
                  >
                    {initError ?? error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    {newPassword.length > 0 ? (
                      <PasswordStrengthPanel
                        password={newPassword}
                        validation={passwordValidation}
                      />
                    ) : null}

                    <Label
                      htmlFor="account-access-new-password"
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
                        id="account-access-new-password"
                        autoComplete="new-password"
                        className={cn(authPasswordInputClass, "[&_input]:pl-10")}
                        value={newPassword}
                        onChange={setNewPassword}
                        required
                        disabled={isPending || Boolean(initError)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <PasswordMatchHint
                      password={newPassword}
                      confirmPassword={confirmPassword}
                    />

                    <Label
                      htmlFor="account-access-confirm-password"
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
                        id="account-access-confirm-password"
                        autoComplete="new-password"
                        className={cn(authPasswordInputClass, "[&_input]:pl-10")}
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        required
                        disabled={isPending || Boolean(initError)}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className={cn(authPrimaryButtonLgClass, "w-full")}
                  disabled={!canSubmit}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      {copy.submittingLabel}
                    </>
                  ) : (
                    copy.submitLabel
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
