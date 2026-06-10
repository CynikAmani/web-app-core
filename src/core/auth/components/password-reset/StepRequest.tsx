"use client";

import { ArrowRight, Loader2, User } from "lucide-react";
import Link from "next/link";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AUTH_PATH } from "@/core/auth/config/auth.routes";
import {
  authGhostLinkClass,
  authInputSurfaceClass,
  authPrimaryButtonLgClass,
} from "@/core/auth/components/auth-form.styles";
import type { PasswordResetWizardApi } from "@/core/auth/hooks/usePasswordResetWizard";

interface StepRequestProps {
  wizard: PasswordResetWizardApi;
}

export function StepRequest({ wizard }: StepRequestProps) {
  const { identityInput, setIdentityInput, submitRequest, isPending, error } =
    wizard;

  return (
    <form onSubmit={submitRequest} className="space-y-6">
      {error && (
        <div
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="reset-identity" className="text-[0.8125rem] font-medium">
          Email or username
        </Label>
        <div className="group relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-brand"
            aria-hidden
          />
          <input
            id="reset-identity"
            type="text"
            autoComplete="username"
            placeholder="username or email"
            className={cn(ui.compose.input(), "h-11 pl-10", authInputSurfaceClass)}
            value={identityInput}
            onChange={(e) => setIdentityInput(e.target.value)}
            maxLength={100}
            required
            disabled={isPending}
            autoFocus
          />
        </div>
        <p className={cn("text-xs leading-relaxed", ui.typography.text.muted)}>
          Enter the email or username you use to sign in. We&apos;ll send a
          6-digit verification code to the email registered with that account.
        </p>
      </div>

      <button
        type="submit"
        className={cn(authPrimaryButtonLgClass, "w-full")}
        disabled={isPending || identityInput.trim().length === 0}
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending code...
          </>
        ) : (
          <>
            Send verification code
            <ArrowRight className="size-4" aria-hidden />
          </>
        )}
      </button>

      <p
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-1.5 text-center text-sm",
          ui.typography.text.secondary,
        )}
      >
        <span>Remembered your password?</span>
        <Link href={AUTH_PATH} className={authGhostLinkClass}>
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
