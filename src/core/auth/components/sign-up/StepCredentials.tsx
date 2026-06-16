import { Check } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { PasswordInput } from "@/core/auth/components/PasswordInput";
import { PasswordStrengthPanel } from "@/core/auth/components/PasswordStrengthPanel";
import { authPasswordInputClass } from "@/core/auth/components/auth-form.styles";
import { EmailAsUsernameToggle } from "./EmailAsUsernameToggle";
import { SignUpField } from "./SignUpField";
import { signUpInputClass } from "./sign-up.styles";
import type { StepCredentialsProps } from "./sign-up.types";

export function StepCredentials({
  form,
  patchForm,
  onUseEmailAsUsernameChange,
  isPending,
  isPasswordValid,
}: StepCredentialsProps) {
  const showPasswordFeedback = form.password.length > 0;

  return (
    <div className="space-y-4">
      <SignUpField label="Username" htmlFor="username">
        <input
          id="username"
          type="text"
          autoComplete="username"
          className={signUpInputClass}
          value={form.username}
          onChange={(e) => patchForm({ username: e.target.value })}
          required
          disabled={isPending || form.useEmailAsUsername}
        />
      </SignUpField>

      <EmailAsUsernameToggle
        checked={form.useEmailAsUsername}
        email={form.email}
        disabled={isPending}
        onCheckedChange={onUseEmailAsUsernameChange}
      />

      <SignUpField
        label="Password"
        htmlFor="password"
        leading={
          showPasswordFeedback ? (
            <div className="space-y-3">
              <PasswordStrengthPanel password={form.password} />
              {!isPasswordValid ? (
                <p
                  className={cn(
                    "rounded-lg border border-border/50 bg-muted/30 px-3.5 py-2.5 text-xs leading-relaxed",
                    ui.typography.text.secondary,
                  )}
                >
                  Complete all password requirements to continue.
                </p>
              ) : (
                <p className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <Check className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
                  Password meets all requirements
                </p>
              )}
            </div>
          ) : null
        }
      >
        <PasswordInput
          id="password"
          autoComplete="new-password"
          className={authPasswordInputClass}
          value={form.password}
          onChange={(password) => patchForm({ password })}
          required
          disabled={isPending}
        />
      </SignUpField>
    </div>
  );
}
