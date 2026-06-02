"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { useSignUpForm } from "@/core/auth/hooks/useSignUpForm";
import type { SignUpStep } from "@/core/auth/types/auth.types";
import { PasswordInput } from "./PasswordInput";
import { PasswordStrengthBar } from "./PasswordStrengthBar";
import { PhonePrefixInput } from "./PhonePrefixInput";

const STEP_LABELS = ["Profile", "Contact", "Credentials"] as const;

interface SignUpFormProps {
  onSwitchToSignIn?: () => void;
}

export function SignUpForm({ onSwitchToSignIn }: SignUpFormProps) {
  const {
    step,
    form,
    patchForm,
    onEmailChange,
    onUseEmailAsUsernameChange,
    onNext,
    onBack,
    onSubmit,
    genders,
    districts,
    lookupsLoading,
    isPending,
    isPasswordValid,
    displayError,
    emailHint,
  } = useSignUpForm();

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <StepIndicator current={step} />

      {displayError && (
        <div
          className={`rounded-md border border-destructive bg-destructive/10 p-3 text-sm ${ui.typography.text.destructive}`}
          role="alert"
        >
          {displayError}
        </div>
      )}

      <div
        key={step}
        className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-4"
      >
        {step === 1 && (
          <>
            <Field label="Full Name" htmlFor="fullName">
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                className={ui.compose.input()}
                value={form.fullName}
                onChange={(e) => patchForm({ fullName: e.target.value })}
                required
                disabled={isPending || lookupsLoading}
              />
            </Field>

            <Field label="Gender" htmlFor="genderId">
              <select
                id="genderId"
                className={ui.compose.input()}
                value={form.genderId}
                onChange={(e) => patchForm({ genderId: e.target.value })}
                required
                disabled={isPending || lookupsLoading}
              >
                <option value="">
                  {lookupsLoading ? "Loading genders..." : "Select gender"}
                </option>
                {genders.map((g) => (
                  <option key={g.genderId} value={String(g.genderId)}>
                    {g.gender}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="District" htmlFor="districtId">
              <select
                id="districtId"
                className={ui.compose.input()}
                value={form.districtId}
                onChange={(e) => patchForm({ districtId: e.target.value })}
                required
                disabled={isPending || lookupsLoading}
              >
                <option value="">
                  {lookupsLoading ? "Loading districts..." : "Select district"}
                </option>
                {districts.map((d) => (
                  <option key={d.id} value={String(d.id)}>
                    {d.districtName}
                  </option>
                ))}
              </select>
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <Field label="National ID Number" htmlFor="nationalId">
              <input
                id="nationalId"
                type="text"
                autoComplete="off"
                className={ui.compose.input()}
                value={form.nationalId}
                onChange={(e) =>
                  patchForm({ nationalId: e.target.value.toUpperCase() })
                }
                required
                disabled={isPending}
              />
            </Field>

            <Field label="Phone Number" htmlFor="phone">
              <PhonePrefixInput
                id="phone"
                value={form.phone}
                onChange={(phone) => patchForm({ phone })}
                disabled={isPending}
                required
              />
            </Field>

            <Field label="Email Address" htmlFor="email">
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={cn(
                  ui.compose.input(),
                  emailHint && ui.compose.input("error"),
                )}
                value={form.email}
                onChange={(e) => onEmailChange(e.target.value)}
                required
                disabled={isPending}
                aria-invalid={Boolean(emailHint)}
              />
              {emailHint && (
                <p className={`text-xs ${ui.typography.text.destructive}`}>
                  {emailHint}
                </p>
              )}
            </Field>
          </>
        )}

        {step === 3 && (
          <>
            <Field label="Username" htmlFor="username">
              <input
                id="username"
                type="text"
                autoComplete="username"
                className={ui.compose.input()}
                value={form.username}
                onChange={(e) => patchForm({ username: e.target.value })}
                required
                disabled={isPending || form.useEmailAsUsername}
              />
            </Field>

            <div className="flex items-center gap-2">
              <Checkbox
                id="useEmailAsUsername"
                checked={form.useEmailAsUsername}
                onCheckedChange={(checked) =>
                  onUseEmailAsUsernameChange(checked === true)
                }
                disabled={isPending}
              />
              <Label
                htmlFor="useEmailAsUsername"
                className="cursor-pointer text-sm font-normal"
              >
                Use email as username
              </Label>
            </div>

            <Field label="Password" htmlFor="password">
              <PasswordInput
                id="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(password) => patchForm({ password })}
                required
                disabled={isPending}
              />
              <PasswordStrengthBar password={form.password} />
            </Field>
          </>
        )}
      </div>

      <div className="flex gap-3 pt-1">
        {step > 1 && (
          <button
            type="button"
            onClick={onBack}
            className={cn(ui.compose.button("outline", "md"), "flex-1 gap-1")}
            disabled={isPending}
          >
            <ChevronLeft className="size-4" aria-hidden />
            Back
          </button>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={onNext}
            className={cn(ui.compose.button("brand", "md"), "flex-1 gap-1")}
            disabled={isPending || lookupsLoading}
          >
            Continue
            <ChevronRight className="size-4" aria-hidden />
          </button>
        ) : (
          <button
            type="submit"
            className={cn(ui.compose.button("brand", "md"), "flex-1")}
            disabled={isPending || !isPasswordValid}
          >
            {isPending ? "Creating account..." : "Create Account"}
          </button>
        )}
      </div>

      <p className={`text-center text-sm ${ui.typography.text.secondary}`}>
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignIn}
          className={`font-medium ${ui.typography.text.brand} hover:underline`}
        >
          Sign in
        </button>
      </p>
    </form>
  );
}

function StepIndicator({ current }: { current: SignUpStep }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between gap-2">
        {STEP_LABELS.map((label, index) => {
          const stepNumber = (index + 1) as SignUpStep;
          const isActive = stepNumber === current;
          const isComplete = stepNumber < current;

          return (
            <div key={label} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-200",
                  isActive && "bg-brand text-primary-foreground",
                  isComplete && "bg-emerald-500/15 text-emerald-600",
                  !isActive &&
                    !isComplete &&
                    "bg-muted text-muted-foreground",
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {stepNumber}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium uppercase tracking-wide sm:text-xs",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-brand transition-all duration-300 ease-out"
          style={{ width: `${(current / 3) * 100}%` }}
        />
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
