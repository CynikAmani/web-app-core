"use client";

import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  KeyRound,
  Loader2,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Badge } from "@/shared/components/ui/badge";
import { ProfileAvatarControl, ProfileIdentityCard } from "@/features/users";
import { ChangePasswordForm } from "@/features/users/me/components/change-password-form";
import { DangerZone } from "@/features/users/me/components/danger-zone";
import { PersonalDetailsForm } from "@/features/users/me/components/personal-details-form";
import { ProfileSectionPanel } from "@/features/users/me/components/profile-section-panel";
import { useMeActions } from "@/features/users/me/hooks/useMeActions";
import { useMeStore, type MeTab } from "@/features/users/me/store/me.store";

type NavItem = {
  id: MeTab;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
};

const SECTION_COPY: Record<
  MeTab,
  { title: string; description: string }
> = {
  profile: {
    title: "Personal details",
    description: "Update your contact information and location.",
  },
  password: {
    title: "Password & sign-in",
    description: "Manage how you sign in to your account.",
  },
  danger: {
    title: "Delete account",
    description: "Permanently remove your account from the platform.",
  },
};

function ProfileSkeleton() {
  return (
    <div className={cn(ui.layout.stack.lg, "animate-pulse py-8")}>
      <div className="h-8 w-32 rounded bg-muted" />
      <div className={cn(ui.surface.inset, "h-28 rounded-lg")} />
      <div className="h-11 w-full rounded-xl bg-muted" />
      <div className={cn(ui.surface.inset, "space-y-3 rounded-lg p-6")}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-11 rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  );
}

export function MeProfileView() {
  const avatarRevision = useMeStore((state) => state.avatarRevision);

  const {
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
  } = useMeActions();

  const navItems: NavItem[] = [
    {
      id: "profile",
      label: "Personal details",
      shortLabel: "Details",
      icon: UserRound,
    },
    {
      id: "password",
      label: "Password",
      shortLabel: "Password",
      icon: KeyRound,
    },
    ...(isSuperAdmin
      ? []
      : [
          {
            id: "danger" as const,
            label: "Delete account",
            shortLabel: "Delete",
            icon: AlertTriangle,
          },
        ]),
  ];

  if (isLoadingProfile && !profile) {
    return (
      <div className={ui.layout.container.narrow}>
        <ProfileSkeleton />
      </div>
    );
  }

  if (profileError && !profile) {
    return (
      <div
        className={cn(
          ui.layout.container.narrow,
          ui.layout.flex.colCenter,
          "min-h-[50vh] gap-4 py-16 text-center",
        )}
      >
        <p className={cn("text-sm", ui.typography.text.destructive)}>
          {profileError}
        </p>
        <button
          type="button"
          onClick={() => void loadProfile(true)}
          className={ui.compose.button("brand", "md")}
        >
          <RefreshCw className="size-4" aria-hidden />
          Try again
        </button>
      </div>
    );
  }

  if (!profile) return null;

  const section = SECTION_COPY[activeTab];

  return (
    <div className={cn(ui.layout.container.narrow, "py-6 sm:py-10")}>
      <header className={cn(ui.layout.stack.sm, "mb-6")}>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className={ui.typography.heading.lg}>Profile</h1>
          {isSuperAdmin ? (
            <Badge variant="secondary" className="gap-1 text-[10px]">
              Super Admin
            </Badge>
          ) : null}
        </div>
        <p className={cn("text-sm", ui.typography.text.secondary)}>
          Manage your personal information and account security.
        </p>
      </header>

      <div className={ui.layout.stack.lg}>
        <ProfileIdentityCard
          profile={profile}
          avatarSlot={
            <ProfileAvatarControl
              fullname={profile.fullname}
              avatarUrl={profile.avatarUrl}
              avatarRevision={avatarRevision}
              isUploading={isUploadingAvatar}
              onUpload={uploadAvatar}
              className="size-16 shrink-0"
            />
          }
        />

        <div className={ui.layout.stack.sm}>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Settings
          </p>
          <div
            className="rounded-lg bg-muted p-1"
            role="tablist"
            aria-label="Profile settings sections"
          >
            <div
              className={cn(
                "grid gap-1",
                navItems.length === 2 ? "grid-cols-2" : "grid-cols-3",
              )}
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`profile-tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls={`profile-panel-${item.id}`}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-md px-2 py-2 text-center transition-all sm:flex-row sm:gap-2 sm:px-3",
                      isActive
                        ? "bg-background text-foreground shadow-sm dark:bg-card"
                        : "text-muted-foreground hover:text-foreground",
                      item.id === "danger" &&
                        isActive &&
                        "text-destructive dark:text-destructive",
                      item.id === "danger" &&
                        !isActive &&
                        "text-destructive/70 hover:text-destructive",
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden />
                    <span className="text-xs font-medium sm:text-sm">
                      <span className="sm:hidden">{item.shortLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </span>
                    {isActive ? (
                      <span
                        className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand sm:hidden"
                        aria-hidden
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          role="tabpanel"
          id={`profile-panel-${activeTab}`}
          aria-labelledby={`profile-tab-${activeTab}`}
          className="min-w-0"
        >
          <ProfileSectionPanel
            title={section.title}
            description={section.description}
          >
            {activeTab === "profile" && (
              <PersonalDetailsForm
                profile={profile}
                draft={personalDraft}
                isSuperAdmin={isSuperAdmin}
                isSaving={isSavingProfile}
                onPatch={patchPersonalDraft}
                onReset={() => resetPersonalDraftFromProfile(profile)}
                onSave={() => saveProfile()}
              />
            )}

            {activeTab === "password" && (
              <ChangePasswordForm
                draft={passwordDraft}
                validation={passwordValidation}
                hasPassword={hasPassword}
                isSaving={isChangingPassword}
                onPatch={patchPasswordDraft}
                onReset={resetPasswordDraft}
                onSubmit={() => void changePassword()}
              />
            )}

            {activeTab === "danger" && !isSuperAdmin && (
              <DangerZone
                isDeleting={isDeletingAccount}
                onDelete={deleteAccount}
              />
            )}

            {(isSavingProfile || isChangingPassword) && (
              <p
                className={cn(
                  "mt-6 flex items-center gap-2 text-xs",
                  ui.typography.text.secondary,
                )}
                aria-live="polite"
              >
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
                Saving…
              </p>
            )}
          </ProfileSectionPanel>
        </div>
      </div>
    </div>
  );
}
