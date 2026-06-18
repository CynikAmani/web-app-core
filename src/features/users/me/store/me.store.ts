import { create } from "zustand";
import { parsePhoneLocalDigits } from "@/core/auth/utils/phone.util";
import type { MeProfile } from "@/features/users/me/types/me.types";

export type MeTab = "profile" | "password" | "danger";

export interface PersonalDetailsDraft {
  fullname: string;
  email: string;
  phone: string;
  nationalId: string;
  genderId: string;
  districtId: string;
}

export interface PasswordDraft {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const EMPTY_PERSONAL_DRAFT: PersonalDetailsDraft = {
  fullname: "",
  email: "",
  phone: "",
  nationalId: "",
  genderId: "",
  districtId: "",
};

const EMPTY_PASSWORD_DRAFT: PasswordDraft = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function profileToDraft(profile: MeProfile): PersonalDetailsDraft {
  return {
    fullname: profile.fullname,
    email: profile.email ?? "",
    phone: parsePhoneLocalDigits(profile.phone),
    nationalId: profile.nationalId ?? "",
    genderId: profile.genderId != null ? String(profile.genderId) : "",
    districtId: profile.districtId != null ? String(profile.districtId) : "",
  };
}

interface MeState {
  profile: MeProfile | null;
  isLoadingProfile: boolean;
  profileError: string | null;
  activeTab: MeTab;
  personalDraft: PersonalDetailsDraft;
  passwordDraft: PasswordDraft;
  isSavingProfile: boolean;
  isUploadingAvatar: boolean;
  isChangingPassword: boolean;
  isDeletingAccount: boolean;
  avatarRevision: number;
  setActiveTab: (tab: MeTab) => void;
  setProfile: (profile: MeProfile | null) => void;
  setProfileLoading: (loading: boolean) => void;
  setProfileError: (error: string | null) => void;
  patchPersonalDraft: (patch: Partial<PersonalDetailsDraft>) => void;
  resetPersonalDraftFromProfile: (profile: MeProfile) => void;
  patchPasswordDraft: (patch: Partial<PasswordDraft>) => void;
  resetPasswordDraft: () => void;
  setSavingProfile: (value: boolean) => void;
  setUploadingAvatar: (value: boolean) => void;
  setChangingPassword: (value: boolean) => void;
  setDeletingAccount: (value: boolean) => void;
  bumpAvatarRevision: () => void;
  reset: () => void;
}

export const useMeStore = create<MeState>((set) => ({
  profile: null,
  isLoadingProfile: false,
  profileError: null,
  activeTab: "profile",
  personalDraft: EMPTY_PERSONAL_DRAFT,
  passwordDraft: EMPTY_PASSWORD_DRAFT,
  isSavingProfile: false,
  isUploadingAvatar: false,
  isChangingPassword: false,
  isDeletingAccount: false,
  avatarRevision: 0,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setProfile: (profile) =>
    set({
      profile,
      personalDraft: profile ? profileToDraft(profile) : EMPTY_PERSONAL_DRAFT,
    }),
  setProfileLoading: (isLoadingProfile) => set({ isLoadingProfile }),
  setProfileError: (profileError) => set({ profileError }),
  patchPersonalDraft: (patch) =>
    set((state) => ({
      personalDraft: { ...state.personalDraft, ...patch },
    })),
  resetPersonalDraftFromProfile: (profile) =>
    set({ personalDraft: profileToDraft(profile) }),
  patchPasswordDraft: (patch) =>
    set((state) => ({
      passwordDraft: { ...state.passwordDraft, ...patch },
    })),
  resetPasswordDraft: () => set({ passwordDraft: EMPTY_PASSWORD_DRAFT }),
  setSavingProfile: (isSavingProfile) => set({ isSavingProfile }),
  setUploadingAvatar: (isUploadingAvatar) => set({ isUploadingAvatar }),
  setChangingPassword: (isChangingPassword) => set({ isChangingPassword }),
  setDeletingAccount: (isDeletingAccount) => set({ isDeletingAccount }),
  bumpAvatarRevision: () =>
    set((state) => ({ avatarRevision: state.avatarRevision + 1 })),
  reset: () =>
    set({
      profile: null,
      isLoadingProfile: false,
      profileError: null,
      activeTab: "profile",
      personalDraft: EMPTY_PERSONAL_DRAFT,
      passwordDraft: EMPTY_PASSWORD_DRAFT,
      isSavingProfile: false,
      isUploadingAvatar: false,
      isChangingPassword: false,
      isDeletingAccount: false,
      avatarRevision: 0,
    }),
}));
