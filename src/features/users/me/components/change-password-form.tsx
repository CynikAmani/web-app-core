"use client";

import { useState } from "react";
import { Eraser, Eye, EyeOff, KeyRound } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { PasswordMatchHint } from "@/core/auth/components/PasswordMatchHint";
import { PasswordStrengthPanel } from "@/core/auth/components/PasswordStrengthPanel";
import type { PasswordDraft } from "@/features/users/me/store/me.store";
import type { PasswordValidationResult } from "@/core/auth/hooks/usePasswordValidation";

const fieldClass = cn(ui.compose.input(), "h-10");

interface ChangePasswordFormProps {
  draft: PasswordDraft;
  validation: PasswordValidationResult;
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
      <Label htmlFor={id} className="text-sm text-muted-foreground">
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
          className={cn(fieldClass, "pr-10")}
          required
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
  isSaving,
  onPatch,
  onReset,
  onSubmit,
}: ChangePasswordFormProps) {
  const passwordsMatch =
    draft.confirmPassword.length > 0 &&
    draft.newPassword === draft.confirmPassword;

  return (
    <form
      className={ui.layout.stack.lg}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <p className={cn("text-sm", ui.typography.text.secondary)}>
        Use a strong password you don&apos;t reuse elsewhere.
      </p>

      <PasswordInput
        id="me-current-password"
        label="Current password"
        value={draft.currentPassword}
        onChange={(value) => onPatch({ currentPassword: value })}
        disabled={isSaving}
        autoComplete="current-password"
      />

      {draft.newPassword.length > 0 && (
        <PasswordStrengthPanel password={draft.newPassword} validation={validation} />
      )}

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

      <div className="flex flex-row items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onReset}
          disabled={isSaving}
          className={ui.compose.button("outline", "md")}
        >
          <Eraser className="size-4" aria-hidden />
          Clear
        </Button>
        <Button
          type="submit"
          disabled={
            isSaving ||
            !validation.isValid ||
            !passwordsMatch ||
            !draft.currentPassword
          }
          className={ui.compose.button("brand", "md")}
        >
          <KeyRound className="size-4" aria-hidden />
          {isSaving ? "Updating…" : "Update password"}
        </Button>
      </div>
    </form>
  );
}
