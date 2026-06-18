"use client";

import { useCallback, useEffect } from "react";
import { toast } from "sonner";
import { ApiError } from "@/core/http";
import { ROLES, useAuthStore, useAuthUser, useRBAC } from "@/core/auth";
import { formatPhoneWithPrefix } from "@/core/auth/utils/phone.util";
import { syncAuthFromProfile } from "@/core/auth/utils/sync-auth-user.util";
import { usePasswordValidation } from "@/core/auth/hooks/usePasswordValidation";
import { meService } from "@/features/users/me/services/me.service";
import { useMeStore } from "@/features/users/me/store/me.store";
import type { MeProfile, UpdateProfileDto } from "@/features/users/me/types/me.types";

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

export function useMeActions() {
  const { hasRole } = useRBAC();
  const { hasPassword } = useAuthUser();
  const isSuperAdmin = hasRole(ROLES.SUPER_ADMIN);

  const profile = useMeStore((state) => state.profile);
  const isLoadingProfile = useMeStore((state) => state.isLoadingProfile);
  const profileError = useMeStore((state) => state.profileError);
  const activeTab = useMeStore((state) => state.activeTab);
  const personalDraft = useMeStore((state) => state.personalDraft);
  const passwordDraft = useMeStore((state) => state.passwordDraft);
  const isSavingProfile = useMeStore((state) => state.isSavingProfile);
  const isUploadingAvatar = useMeStore((state) => state.isUploadingAvatar);
  const isChangingPassword = useMeStore((state) => state.isChangingPassword);
  const isDeletingAccount = useMeStore((state) => state.isDeletingAccount);

  const setActiveTab = useMeStore((state) => state.setActiveTab);
  const patchPersonalDraft = useMeStore((state) => state.patchPersonalDraft);
  const resetPersonalDraftFromProfile = useMeStore(
    (state) => state.resetPersonalDraftFromProfile,
  );
  const patchPasswordDraft = useMeStore((state) => state.patchPasswordDraft);
  const resetPasswordDraft = useMeStore((state) => state.resetPasswordDraft);

  const passwordValidation = usePasswordValidation(passwordDraft.newPassword);

  const loadProfile = useCallback(async (force = false) => {
    const store = useMeStore.getState();
    if (!force && (store.profile || store.isLoadingProfile)) return;

    store.setProfileLoading(true);
    store.setProfileError(null);

    try {
      const data = await meService.getProfile();
      store.setProfile(data);
    } catch (error) {
      const message = toErrorMessage(error, "Unable to load your profile.");
      store.setProfileError(message);
      toast.error(message);
    } finally {
      store.setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile(true);

    return () => {
      useMeStore.getState().reset();
    };
  }, [loadProfile]);

  useEffect(() => {
    if (isSuperAdmin && activeTab === "danger") {
      setActiveTab("profile");
    }
  }, [isSuperAdmin, activeTab, setActiveTab]);

  const saveProfile = useCallback(async (): Promise<boolean> => {
    if (isSuperAdmin) return false;

    const store = useMeStore.getState();
    const draft = store.personalDraft;

    const payload: UpdateProfileDto = {
      fullname: draft.fullname.trim(),
      email: draft.email.trim() || undefined,
      phone: draft.phone.trim()
        ? formatPhoneWithPrefix(draft.phone.trim())
        : undefined,
      nationalId: draft.nationalId.trim() || undefined,
      genderId: draft.genderId ? Number(draft.genderId) : undefined,
      districtId: draft.districtId ? Number(draft.districtId) : undefined,
    };

    if (!payload.fullname) {
      toast.error("Full name is required.");
      return false;
    }

    store.setSavingProfile(true);

    try {
      const updated = await meService.updateProfile(payload);
      store.setProfile(updated);
      syncAuthFromProfile(updated);
      toast.success("Profile updated successfully.");
      return true;
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to update profile."));
      return false;
    } finally {
      store.setSavingProfile(false);
    }
  }, [isSuperAdmin]);

  const uploadAvatar = useCallback(async (file: File) => {
    const store = useMeStore.getState();
    store.setUploadingAvatar(true);

    try {
      const updated = await meService.uploadAvatar(file);
      store.setProfile(updated);
      store.bumpAvatarRevision();
      syncAuthFromProfile(updated);
      toast.success("Avatar updated successfully.");
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to upload avatar."));
      throw error;
    } finally {
      store.setUploadingAvatar(false);
    }
  }, []);

  const changePassword = useCallback(async () => {
    const store = useMeStore.getState();
    const draft = store.passwordDraft;
    const userHasPassword =
      useAuthStore.getState().user?.hasPassword ?? hasPassword;

    if (userHasPassword && !draft.currentPassword.trim()) {
      toast.error("Current password is required.");
      return;
    }

    if (!passwordValidation.isValid) {
      toast.error("New password does not meet security requirements.");
      return;
    }

    if (draft.newPassword !== draft.confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    store.setChangingPassword(true);

    try {
      const response = await meService.changePassword({
        newPassword: draft.newPassword,
        ...(userHasPassword
          ? { currentPassword: draft.currentPassword }
          : {}),
      });

      useAuthStore.getState().updateUser({ hasPassword: true });
      store.resetPasswordDraft();
      toast.success(
        response.message ||
          (userHasPassword
            ? "Password changed successfully."
            : "Account password set successfully."),
      );
    } catch (error) {
      toast.error(
        toErrorMessage(
          error,
          userHasPassword
            ? "Failed to change password."
            : "Failed to set account password.",
        ),
      );
    } finally {
      store.setChangingPassword(false);
    }
  }, [hasPassword, passwordValidation.isValid]);

  const deleteAccount = useCallback(async (): Promise<boolean> => {
    if (isSuperAdmin) return false;

    const store = useMeStore.getState();
    store.setDeletingAccount(true);

    try {
      const response = await meService.deleteAccount();
      useAuthStore.getState().clearAuth();
      store.reset();
      toast.success(response.message || "Account deleted.");
      window.location.href = "/auth/login";
      return true;
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to delete account."));
      return false;
    } finally {
      store.setDeletingAccount(false);
    }
  }, [isSuperAdmin]);

  return {
    profile,
    isLoadingProfile,
    profileError,
    activeTab,
    personalDraft,
    passwordDraft,
    passwordValidation,
    isSavingProfile,
    isUploadingAvatar,
    isChangingPassword,
    isDeletingAccount,
    isSuperAdmin,
    hasPassword,
    setActiveTab,
    patchPersonalDraft,
    resetPersonalDraftFromProfile,
    patchPasswordDraft,
    resetPasswordDraft,
    loadProfile,
    saveProfile,
    uploadAvatar,
    changePassword,
    deleteAccount,
  };
}
