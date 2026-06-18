"use client";

import { useState } from "react";
import { ChevronLeft, Eye, EyeOff, KeyRound, SkipForward } from "lucide-react";
import {
  authInputSurfaceClass,
  authPrimaryButtonClass,
  authSurfaceButtonClass,
} from "@/core/auth/components/auth-form.styles";
import { PasswordMatchHint } from "@/core/auth/components/PasswordMatchHint";
import { PasswordStrengthPanel } from "@/core/auth/components/PasswordStrengthPanel";
import type { AccountSetupPasswordDraft } from "@/core/auth/google/onboarding/types/account-setup.types";
import type { PasswordValidationResult } from "@/core/auth/hooks/usePasswordValidation";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

const fieldClass = cn(ui.compose.input(), "h-11 pr-10", authInputSurfaceClass);
const labelClass = "text-[0.8125rem] font-medium";

interface AccountSetupSecurityStepProps {
  draft: AccountSetupPasswordDraft;
  validation: PasswordValidationResult;
  isSaving: boolean;
  onPatch: (patch: Partial<AccountSetupPasswordDraft>) => void;
  onBack: () => void;
  onSkip: () => void;
  onFinish: () => void;
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  disabled,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={ui.layout.stack.sm}>
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={fieldClass}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className={cn(
            "absolute top-1/2 right-2.5 -translate-y-1/2",
            ui.typography.text.secondary,
            "hover:text-foreground",
          )}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? (
            <EyeOff className="size-4" aria-hidden />
          ) : (
            <Eye className="size-4" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}

export function AccountSetupSecurityStep({
  draft,
  validation,
  isSaving,
  onPatch,
  onBack,
  onSkip,
  onFinish,
}: AccountSetupSecurityStepProps) {
  const wantsPassword =
    draft.newPassword.length > 0 || draft.confirmPassword.length > 0;
  const passwordsMatch =
    draft.confirmPassword.length > 0 &&
    draft.newPassword === draft.confirmPassword;

  return (
    <form
      className={ui.layout.stack.lg}
      onSubmit={(event) => {
        event.preventDefault();
        onFinish();
      }}
    >
      <div className={ui.layout.stack.sm}>
        <h2 className={ui.typography.heading.sm}>Secure your account</h2>
        <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
          Optionally set a password so you can also sign in with email or
          username. You can skip this and continue using Google.
        </p>
      </div>

      {draft.newPassword.length > 0 && (
        <PasswordStrengthPanel
          password={draft.newPassword}
          validation={validation}
        />
      )}

      <PasswordField
        id="setup-new-password"
        label="Password (optional)"
        value={draft.newPassword}
        onChange={(value) => onPatch({ newPassword: value })}
        disabled={isSaving}
        autoComplete="new-password"
      />

      <div className={ui.layout.stack.sm}>
        <PasswordMatchHint
          password={draft.newPassword}
          confirmPassword={draft.confirmPassword}
        />
        <PasswordField
          id="setup-confirm-password"
          label="Confirm password"
          value={draft.confirmPassword}
          onChange={(value) => onPatch({ confirmPassword: value })}
          disabled={isSaving}
          autoComplete="new-password"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          disabled={isSaving}
          className={cn(authSurfaceButtonClass, "h-11 flex-1 gap-1")}
        >
          <ChevronLeft className="size-4" aria-hidden />
          Back
        </button>

        <button
          type="button"
          onClick={onSkip}
          disabled={isSaving}
          className={cn(authSurfaceButtonClass, "h-11 flex-1 gap-1")}
        >
          <SkipForward className="size-4" aria-hidden />
          Skip for now
        </button>

        <button
          type="submit"
          disabled={
            isSaving ||
            (wantsPassword && (!validation.isValid || !passwordsMatch))
          }
          className={cn(authPrimaryButtonClass, "h-11 flex-1 gap-1")}
        >
          <KeyRound className="size-4" aria-hidden />
          {isSaving ? "Finishing…" : wantsPassword ? "Save & finish" : "Finish setup"}
        </button>
      </div>
    </form>
  );
}
