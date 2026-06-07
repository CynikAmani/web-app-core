"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  authGhostLinkClass,
  authPrimaryButtonClass,
  authSurfaceButtonClass,
} from "@/core/auth/components/auth-form.styles";
import { useSignUpForm } from "@/core/auth/hooks/useSignUpForm";
import { StepContact } from "./sign-up/StepContact";
import { StepCredentials } from "./sign-up/StepCredentials";
import { StepIndicator } from "./sign-up/StepIndicator";
import { StepProfile } from "./sign-up/StepProfile";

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
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6"
    >
      <StepIndicator current={step} />

      {displayError && (
        <div
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
          role="alert"
        >
          {displayError}
        </div>
      )}

      <div
        key={step}
        className="animate-in fade-in slide-in-from-right-2 space-y-4 duration-300"
      >
        {step === 1 && (
          <StepProfile
            form={form}
            patchForm={patchForm}
            genders={genders}
            districts={districts}
            lookupsLoading={lookupsLoading}
            isPending={isPending}
          />
        )}

        {step === 2 && (
          <StepContact
            form={form}
            patchForm={patchForm}
            onEmailChange={onEmailChange}
            emailHint={emailHint}
            isPending={isPending}
          />
        )}

        {step === 3 && (
          <StepCredentials
            form={form}
            patchForm={patchForm}
            onUseEmailAsUsernameChange={onUseEmailAsUsernameChange}
            isPending={isPending}
            isPasswordValid={isPasswordValid}
          />
        )}
      </div>

      <div className="flex gap-3 pt-1">
        {step > 1 && (
          <button
            type="button"
            onClick={onBack}
            className={cn(authSurfaceButtonClass, "h-11 flex-1 gap-1")}
            disabled={isPending}
          >
            <ChevronLeft className="size-4" aria-hidden />
            Back
          </button>
        )}

        {step < 3 ? (
          <button
            type="submit"
            className={cn(authPrimaryButtonClass, "h-11 flex-1 gap-1")}
            disabled={isPending || lookupsLoading}
          >
            Continue
            <ChevronRight className="size-4" aria-hidden />
          </button>
        ) : (
          <button
            type="submit"
            className={cn(authPrimaryButtonClass, "h-11 flex-1")}
            disabled={isPending || !isPasswordValid}
          >
            {isPending ? "Creating account..." : "Create Account"}
          </button>
        )}
      </div>

      <p
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-1.5 text-center text-sm",
          ui.typography.text.secondary,
        )}
      >
        <span>Already have an account?</span>
        <button
          type="button"
          onClick={onSwitchToSignIn}
          className={authGhostLinkClass}
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
