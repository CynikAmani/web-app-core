"use client";

import { useState } from "react";
import { Eraser, Eye, EyeOff, KeyRound } from "lucide-react";
import { PasswordMatchHint } from "@/core/auth/components/PasswordMatchHint";
import { PasswordStrengthPanel } from "@/core/auth/components/PasswordStrengthPanel";
import type { PasswordValidationResult } from "@/core/auth/hooks/usePasswordValidation";
import {
  profileFieldClass,
  profileLabelClass,
} from "@/features/users/components/profile-form.styles";
import type { PasswordDraft } from "@/features/users/me/store/me.store";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface ChangePasswordFormProps {
  draft: PasswordDraft;
  validation: PasswordValidationResult;
  hasPassword: boolean;
  isSaving: boolean;
  onPatch: (patch: Partial<PasswordDraft>) => void;
  onReset: () => void;
  onSubmit: () => void;
}

function PasswordInput({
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
      <Label htmlFor={id} className={profileLabelClass}>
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
          className={cn(profileFieldClass, "pr-10")}
          required
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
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

export function ChangePasswordForm({
  draft,
  validation,
  hasPassword,
  isSaving,
  onPatch,
  onReset,
  onSubmit,
}: ChangePasswordFormProps) {
  const passwordsMatch =
    draft.confirmPassword.length > 0 &&
    draft.newPassword === draft.confirmPassword;

  const helperText = hasPassword
    ? "Update your sign-in password below."
    : "You currently sign in with Google. Add a password if you also want to sign in with email or username.";

  const submitLabel = hasPassword ? "Update password" : "Set account password";
  const submittingLabel = hasPassword ? "Updating…" : "Setting…";

  const canSubmit =
    !isSaving &&
    validation.isValid &&
    passwordsMatch &&
    (hasPassword ? draft.currentPassword.trim().length > 0 : true);

  return (
    <form
      className={ui.layout.stack.lg}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
        {helperText}
      </p>

      {hasPassword ? (
        <PasswordInput
          id="me-current-password"
          label="Current password"
          value={draft.currentPassword}
          onChange={(value) => onPatch({ currentPassword: value })}
          disabled={isSaving}
          autoComplete="current-password"
        />
      ) : null}

      {draft.newPassword.length > 0 ? (
        <PasswordStrengthPanel password={draft.newPassword} validation={validation} />
      ) : null}

      <PasswordInput
        id="me-new-password"
        label="New password"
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
        <PasswordInput
          id="me-confirm-password"
          label="Confirm new password"
          value={draft.confirmPassword}
          onChange={(value) => onPatch({ confirmPassword: value })}
          disabled={isSaving}
          autoComplete="new-password"
        />
      </div>

      <div className="flex flex-row items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onReset}
          disabled={isSaving}
          className={ui.compose.glassButton("sm")}
        >
          <Eraser className="size-4" aria-hidden />
          Clear
        </button>
        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            ui.compose.button("brand", "sm"),
            "shadow-md shadow-brand/15",
          )}
        >
          <KeyRound className="size-4" aria-hidden />
          {isSaving ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}
