"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ApiError } from "@/core/http";
import { OAUTH_DASHBOARD_PATH } from "@/core/auth/google/config/google-oauth.config";
import {
  EMPTY_ACCOUNT_SETUP_PASSWORD,
  EMPTY_ACCOUNT_SETUP_PERSONAL,
  type AccountSetupPasswordDraft,
  type AccountSetupPersonalDraft,
  type AccountSetupStep,
} from "@/core/auth/google/onboarding/types/account-setup.types";
import { usePasswordValidation } from "@/core/auth/hooks/usePasswordValidation";
import {
  formatPhoneWithPrefix,
  parsePhoneLocalDigits,
} from "@/core/auth/utils/phone.util";
import { isProfileIncomplete } from "@/core/auth/utils/profile-completion.util";
import { syncAuthFromProfile } from "@/core/auth/utils/sync-auth-user.util";
import { useAuthStore } from "@/core/auth/store/auth.store";
import { meService } from "@/features/users/me/services/me.service";
import type { MeProfile } from "@/features/users/me/types/me.types";
import type { UpdateProfileDto } from "@/features/users/me/types/me.types";

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

function profileToPersonalDraft(profile: MeProfile): AccountSetupPersonalDraft {
  return {
    nationalId:
      profile.nationalId === "OAUTH-PENDING" ? "" : (profile.nationalId ?? ""),
    phone: parsePhoneLocalDigits(profile.phone),
    genderId: profile.genderId != null ? String(profile.genderId) : "",
    districtId: profile.districtId != null ? String(profile.districtId) : "",
  };
}

export function useAccountSetupWizard() {
  const router = useRouter();
  const authUser = useAuthStore((state) => state.user);

  const [step, setStep] = useState<AccountSetupStep>(1);
  const [profile, setProfile] = useState<MeProfile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [personalDraft, setPersonalDraft] = useState(EMPTY_ACCOUNT_SETUP_PERSONAL);
  const [passwordDraft, setPasswordDraft] = useState(EMPTY_ACCOUNT_SETUP_PASSWORD);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const passwordValidation = usePasswordValidation(passwordDraft.newPassword);

  const loadProfile = useCallback(async () => {
    setIsLoadingProfile(true);
    setProfileError(null);

    try {
      const data = await meService.getProfile();
      setProfile(data);
      setPersonalDraft(profileToPersonalDraft(data));
    } catch (error) {
      const message = toErrorMessage(error, "Unable to load your account details.");
      setProfileError(message);
      toast.error(message);
    } finally {
      setIsLoadingProfile(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  const patchPersonalDraft = useCallback(
    (patch: Partial<AccountSetupPersonalDraft>) => {
      setPersonalDraft((current) => ({ ...current, ...patch }));
    },
    [],
  );

  const patchPasswordDraft = useCallback(
    (patch: Partial<AccountSetupPasswordDraft>) => {
      setPasswordDraft((current) => ({ ...current, ...patch }));
    },
    [],
  );

  const validatePersonalStep = useCallback((): string | null => {
    if (!personalDraft.nationalId.trim()) return "National ID is required.";
    if (personalDraft.phone.length < 9) {
      return "Enter a valid 9-digit phone number.";
    }
    if (!personalDraft.genderId) return "Please select your gender.";
    if (!personalDraft.districtId) return "Please select your district.";
    return null;
  }, [personalDraft]);

  const savePersonalDetails = useCallback(async (): Promise<boolean> => {
    const validationError = validatePersonalStep();
    if (validationError) {
      toast.error(validationError);
      return false;
    }

    const payload: UpdateProfileDto = {
      nationalId: personalDraft.nationalId.trim(),
      phone: formatPhoneWithPrefix(personalDraft.phone),
      genderId: Number(personalDraft.genderId),
      districtId: Number(personalDraft.districtId),
    };

    setIsSavingProfile(true);

    try {
      const updated = await meService.updateProfile(payload);
      setProfile(updated);
      setPersonalDraft(profileToPersonalDraft(updated));
      syncAuthFromProfile(updated);
      return true;
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to save your details."));
      return false;
    } finally {
      setIsSavingProfile(false);
    }
  }, [personalDraft, validatePersonalStep]);

  const completeOnboarding = useCallback(() => {
    const user = useAuthStore.getState().user;
    if (user && isProfileIncomplete(user)) {
      toast.error("Please complete all required profile fields.");
      setStep(1);
      return;
    }

    router.replace(OAUTH_DASHBOARD_PATH);
  }, [router]);

  const goToSecurityStep = useCallback(async () => {
    const saved = await savePersonalDetails();
    if (saved) setStep(2);
  }, [savePersonalDetails]);

  const skipPasswordAndFinish = useCallback(() => {
    completeOnboarding();
  }, [completeOnboarding]);

  const savePasswordAndFinish = useCallback(async () => {
    const { newPassword, confirmPassword } = passwordDraft;

    if (!newPassword && !confirmPassword) {
      completeOnboarding();
      return;
    }

    if (!passwordValidation.isValid) {
      toast.error("Password does not meet security requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Password confirmation does not match.");
      return;
    }

    setIsSavingPassword(true);

    try {
      await meService.changePassword({ newPassword });
      useAuthStore.getState().updateUser({ hasPassword: true });
      toast.success("Password configured successfully.");
      completeOnboarding();
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to set password."));
    } finally {
      setIsSavingPassword(false);
    }
  }, [completeOnboarding, passwordDraft, passwordValidation.isValid]);

  const displayIdentity = profile ?? (authUser
    ? {
        userId: authUser.userId,
        fullname: authUser.fullname,
        email: authUser.email,
        avatarUrl: authUser.avatarUrl,
        phone: authUser.phone ?? null,
        nationalId: authUser.nationalId ?? null,
        genderId: authUser.genderId ?? null,
        districtId: authUser.districtId ?? null,
        isBlocked: authUser.isBlocked ?? false,
        genders: null,
        districts: null,
        roles: authUser.roles,
        permissions: authUser.permissions,
      }
    : null);

  return {
    step,
    profile: displayIdentity,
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
  };
}
