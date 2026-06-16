"use client";

import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  KeyRound,
  Loader2,
  RefreshCw,
  Shield,
  UserRound,
} from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Badge } from "@/shared/components/ui/badge";
import { ProfileAvatarControl } from "@/features/users";
import { ChangePasswordForm } from "@/features/users/me/components/change-password-form";
import { DangerZone } from "@/features/users/me/components/danger-zone";
import { PersonalDetailsForm } from "@/features/users/me/components/personal-details-form";
import { useMeActions } from "@/features/users/me/hooks/useMeActions";
import { useMeStore, type MeTab } from "@/features/users/me/store/me.store";

type NavItem = {
  id: MeTab;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
};

function ProfileSkeleton() {
  return (
    <div className={cn(ui.layout.stack.lg, "animate-pulse py-8")}>
      <div className="h-8 w-32 rounded bg-muted" />
      <div className="size-24 rounded-full bg-muted" />
      <div className="h-11 w-full rounded-lg bg-muted" />
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-10 rounded-lg bg-muted" />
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

  return (
    <div className={cn(ui.layout.container.narrow, "py-6 sm:py-10")}>
      <header className={cn(ui.layout.stack.sm, "mb-6")}>
        <h1 className={ui.typography.heading.lg}>Profile</h1>
        <p className={cn("text-sm", ui.typography.text.secondary)}>
          Manage your personal information and account security.
        </p>
      </header>

      <div className={ui.layout.stack.lg}>
        {/* Identity */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-start sm:gap-6">
          <ProfileAvatarControl
            fullname={profile.fullname}
            avatarUrl={profile.avatarUrl}
            avatarRevision={avatarRevision}
            isUploading={isUploadingAvatar}
            onUpload={uploadAvatar}
            className="shrink-0 self-center sm:self-auto"
          />
          <div className={cn(ui.layout.stack.sm, "text-center sm:text-left")}>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <p className="text-base font-medium text-foreground">
                {profile.fullname}
              </p>
              {isSuperAdmin && (
                <Badge variant="secondary" className="gap-1 text-[10px]">
                  <Shield className="size-3" aria-hidden />
                  Super Admin
                </Badge>
              )}
            </div>
            <p className="text-sm text-foreground">
              <span className="text-muted-foreground">Username · </span>
              <span className="font-medium">{profile.userId}</span>
            </p>
            <p className={cn("text-sm", ui.typography.text.secondary)}>
              {profile.email ?? "No email on file"}
            </p>
          </div>
        </div>

        {/* Segmented tab bar — reads clearly as tabs on mobile and desktop */}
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
                    {isActive && (
                      <span
                        className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand sm:hidden"
                        aria-hidden
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab panels */}
        <div
          role="tabpanel"
          id={`profile-panel-${activeTab}`}
          aria-labelledby={`profile-tab-${activeTab}`}
          className="min-w-0"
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
        </div>
      </div>
    </div>
  );
}
