"use client";

import { Loader2, RefreshCw } from "lucide-react";
import { AuthCardWrapper } from "@/core/auth/components/AuthCardWrapper";
import { authSurfaceButtonClass } from "@/core/auth/components/auth-form.styles";
import { AccountSetupPersonalStep } from "@/core/auth/google/onboarding/components/AccountSetupPersonalStep";
import { AccountSetupSecurityStep } from "@/core/auth/google/onboarding/components/AccountSetupSecurityStep";
import { AccountSetupStepIndicator } from "@/core/auth/google/onboarding/components/AccountSetupStepIndicator";
import { useAccountSetupWizard } from "@/core/auth/google/onboarding/hooks/useAccountSetupWizard";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

export function AccountSetupWizard() {
  const {
    step,
    profile,
    isLoadingProfile,
    profileError,
    personalDraft,
    passwordDraft,
    passwordValidation,
    isSavingProfile,
    isSavingPassword,
    patchPersonalDraft,
    patchPasswordDraft,
    loadProfile,
    goToSecurityStep,
    skipPasswordAndFinish,
    savePasswordAndFinish,
    setStep,
  } = useAccountSetupWizard();

  if (isLoadingProfile) {
    return (
      <AuthCardWrapper
        eyebrow="Complete setup"
        title="Welcome to Xander Creditors"
        description="Finish your registration to unlock the platform. This only takes a moment."
      >
        <div className={cn(ui.layout.flex.colCenter, "py-12")}>
          <Loader2 className="size-8 animate-spin text-brand" aria-hidden />
          <p className={cn("mt-4 text-sm", ui.typography.text.secondary)}>
            Loading your account…
          </p>
        </div>
      </AuthCardWrapper>
    );
  }

  if (profileError || !profile) {
    return (
      <AuthCardWrapper
        eyebrow="Complete setup"
        title="Welcome to Xander Creditors"
        description="Finish your registration to unlock the platform. This only takes a moment."
      >
        <div className={cn(ui.layout.stack.md, "py-6 text-center")}>
          <p className={cn("text-sm", ui.typography.text.destructive)}>
            {profileError ?? "Unable to load account details."}
          </p>
          <button
            type="button"
            onClick={() => void loadProfile()}
            className={cn(authSurfaceButtonClass, "mx-auto gap-2")}
          >
            <RefreshCw className="size-4" aria-hidden />
            Try again
          </button>
        </div>
      </AuthCardWrapper>
    );
  }

  return (
    <AuthCardWrapper
      eyebrow="Complete setup"
      title="Welcome to Xander Creditors"
      description="Finish your registration to unlock the platform. This only takes a moment."
    >
      <div className={ui.layout.stack.lg}>
        <AccountSetupStepIndicator current={step} />

        <div
          key={step}
          className="animate-in fade-in slide-in-from-right-2 duration-300"
        >
          {step === 1 ? (
            <AccountSetupPersonalStep
              profile={profile}
              draft={personalDraft}
              isSaving={isSavingProfile}
              onPatch={patchPersonalDraft}
              onContinue={() => void goToSecurityStep()}
            />
          ) : (
            <AccountSetupSecurityStep
              draft={passwordDraft}
              validation={passwordValidation}
              isSaving={isSavingPassword}
              onPatch={patchPasswordDraft}
              onBack={() => setStep(1)}
              onSkip={skipPasswordAndFinish}
              onFinish={() => void savePasswordAndFinish()}
            />
          )}
        </div>
      </div>
    </AuthCardWrapper>
  );
}
