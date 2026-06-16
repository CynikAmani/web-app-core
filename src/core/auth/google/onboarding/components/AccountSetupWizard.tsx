"use client";

import { Loader2, RefreshCw } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AccountSetupPersonalStep } from "@/core/auth/google/onboarding/components/AccountSetupPersonalStep";
import { AccountSetupSecurityStep } from "@/core/auth/google/onboarding/components/AccountSetupSecurityStep";
import { AccountSetupStepIndicator } from "@/core/auth/google/onboarding/components/AccountSetupStepIndicator";
import { useAccountSetupWizard } from "@/core/auth/google/onboarding/hooks/useAccountSetupWizard";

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
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="size-8 animate-spin text-slate-400" aria-hidden />
        <p className="mt-4 text-sm tracking-wide text-slate-500">
          Loading your account…
        </p>
      </div>
    );
  }

  if (profileError || !profile) {
    return (
      <div className="space-y-4 py-8 text-center">
        <p className="text-sm text-red-400">
          {profileError ?? "Unable to load account details."}
        </p>
        <button
          type="button"
          onClick={() => void loadProfile()}
          className={cn(
            ui.compose.button("outline", "md"),
            "mx-auto gap-2 border-slate-700 text-slate-200",
          )}
        >
          <RefreshCw className="size-4" aria-hidden />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          Complete setup
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Welcome to Xander Creditors
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Finish your registration to unlock the platform. This only takes a
          moment.
        </p>
      </header>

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
  );
}
