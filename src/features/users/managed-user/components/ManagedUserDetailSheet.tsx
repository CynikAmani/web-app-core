"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Loader2, RotateCw, Save, X } from "lucide-react";
import { PhonePrefixInput } from "@/core/auth/components/PhonePrefixInput";
import {
  formatPhoneWithPrefix,
  parsePhoneLocalDigits,
} from "@/core/auth/utils/phone.util";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { useRBAC } from "@/core/auth";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import {
  ProfileAvatarControl,
  ProfileIdentityCard,
  type ProfileIdentity,
} from "@/features/users";
import {
  profileFieldClass,
  profileLabelClass,
  profileSelectClass,
} from "@/features/users/components/profile-form.styles";
import { GenderSelector } from "@/features/users/components/gender-selector";
import { ManagedUserOperationsPanel } from "@/features/users/managed-user/components/ManagedUserOperationsPanel";
import { RoleAssignmentPicker } from "@/features/users/managed-user/components/RoleAssignmentPicker";
import {
  displayFieldValue,
  isEmptyFieldValue,
} from "@/features/users/managed-user/utils/field-display.util";
import {
  getUserStatusBadgeClass,
  getUserStatusLabel,
  resolveUserLifecycleState,
} from "@/features/users/managed-user/utils/user-status.util";
import type { RoleSummary } from "@/features/role-management/types";
import type {
  ManagedUserDetail,
  UpdateManagedUserDto,
} from "@/features/users/managed-user/types/managed-user.types";

interface ManagedUserDetailSheetProps {
  open: boolean;
  userId: string | null;
  detail: ManagedUserDetail | null;
  isLoading: boolean;
  error: string | null;
  avatarRevision: number;
  isUpdating: boolean;
  isUploadingAvatar: boolean;
  pendingAction: string | null;
  roles: RoleSummary[];
  onOpenChange: (open: boolean) => void;
  onRetry: () => void;
  onUpdate: (userId: string, dto: UpdateManagedUserDto) => Promise<ManagedUserDetail | null>;
  onUploadAvatar: (userId: string, file: File) => Promise<ManagedUserDetail | null>;
  onRegenerateRecovery: (userId: string) => Promise<boolean>;
  onTerminateSessions: (userId: string) => Promise<boolean>;
  onToggleBlock: (userId: string, isBlocked: boolean) => Promise<boolean>;
  onSoftDelete: (userId: string) => Promise<boolean>;
  onRestore: (userId: string) => Promise<boolean>;
}

function toProfileIdentity(detail: ManagedUserDetail): ProfileIdentity {
  return {
    userId: detail.userId,
    fullname: detail.fullname,
    email: detail.email,
    avatarUrl: detail.avatarUrl,
  };
}

function SheetSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2 px-6 py-5">
      <div className="px-1">
        <h3 className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          {title}
        </h3>
        {description ? (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div
        className={cn(
          "rounded-2xl p-4",
          ui.glass.fill,
          ui.glass.innerFrame,
        )}
      >
        {children}
      </div>
    </section>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  const empty = isEmptyFieldValue(value);

  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 wrap-break-words text-sm",
          empty
            ? "italic text-muted-foreground/70"
            : "font-medium text-foreground",
        )}
      >
        {displayFieldValue(value)}
      </p>
    </div>
  );
}

export function ManagedUserDetailSheet({
  open,
  userId,
  detail,
  isLoading,
  error,
  avatarRevision,
  isUpdating,
  isUploadingAvatar,
  pendingAction,
  roles,
  onOpenChange,
  onRetry,
  onUpdate,
  onUploadAvatar,
  onRegenerateRecovery,
  onTerminateSessions,
  onToggleBlock,
  onSoftDelete,
  onRestore,
}: ManagedUserDetailSheetProps) {
  const { hasPermission } = useRBAC();
  const { genders, districts, isLoading: lookupsLoading } = useLookups();

  const canUpdate = hasPermission(PERMISSIONS.USERS.UPDATE);

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [genderId, setGenderId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [roleIds, setRoleIds] = useState<number[]>([]);

  useEffect(() => {
    if (!detail) return;

    setFullname(detail.fullname);
    setEmail(detail.email ?? "");
    setPhone(parsePhoneLocalDigits(detail.phone));
    setNationalId(detail.nationalId ?? "");
    setGenderId(detail.genderId ? String(detail.genderId) : "");
    setDistrictId(detail.districtId ? String(detail.districtId) : "");
    setRoleIds(detail.roleAssignments.map((role) => role.roleId));
  }, [detail]);

  const resetFormFromDetail = useCallback(() => {
    if (!detail) return;

    setFullname(detail.fullname);
    setEmail(detail.email ?? "");
    setPhone(parsePhoneLocalDigits(detail.phone));
    setNationalId(detail.nationalId ?? "");
    setGenderId(detail.genderId ? String(detail.genderId) : "");
    setDistrictId(detail.districtId ? String(detail.districtId) : "");
    setRoleIds(detail.roleAssignments.map((role) => role.roleId));
  }, [detail]);

  const lifecycle = useMemo(
    () =>
      detail
        ? resolveUserLifecycleState({
            deletedAt: detail.deletedAt,
            isBlocked: detail.isBlocked,
          })
        : "active",
    [detail],
  );

  const isDirty = useMemo(() => {
    if (!detail) return false;

    const originalRoleIds = detail.roleAssignments
      .map((role) => role.roleId)
      .sort((a, b) => a - b);
    const draftRoleIds = [...roleIds].sort((a, b) => a - b);

    return (
      fullname.trim() !== detail.fullname ||
      email.trim() !== (detail.email ?? "") ||
      phone.trim() !== parsePhoneLocalDigits(detail.phone) ||
      nationalId.trim() !== (detail.nationalId ?? "") ||
      (genderId ? Number(genderId) : null) !== detail.genderId ||
      (districtId ? Number(districtId) : null) !== detail.districtId ||
      JSON.stringify(originalRoleIds) !== JSON.stringify(draftRoleIds)
    );
  }, [detail, districtId, email, fullname, genderId, nationalId, phone, roleIds]);

  const handleSave = useCallback(async () => {
    if (!detail || !userId || !canUpdate || !isDirty) return;

    try {
      await onUpdate(userId, {
        fullname: fullname.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() ? formatPhoneWithPrefix(phone.trim()) : undefined,
        nationalId: nationalId.trim() || undefined,
        genderId: genderId ? Number(genderId) : undefined,
        districtId: districtId ? Number(districtId) : undefined,
        roleIds,
      });
    } catch {
      /* errors surfaced via toast in action hook */
    }
  }, [
    canUpdate,
    detail,
    districtId,
    email,
    fullname,
    genderId,
    isDirty,
    nationalId,
    onUpdate,
    phone,
    roleIds,
    userId,
  ]);

  const genderLabel =
    detail?.genders?.gender ??
    genders.find((g) => g.genderId === detail?.genderId)?.gender ??
    "";

  const districtLabel =
    detail?.districts?.districtName ??
    districts.find((d) => d.id === detail?.districtId)?.districtName ??
    "";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]",
            "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-300",
          )}
        />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col outline-none",
            "border-l border-white/20 bg-background/85 backdrop-blur-2xl",
            "shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.25)]",
            "dark:border-white/10 dark:bg-zinc-950/90",
            "data-open:animate-in data-open:slide-in-from-right data-closed:animate-out data-closed:slide-out-to-right duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-40",
              ui.glass.specular,
            )}
          />

          <header className="relative flex shrink-0 items-start justify-between gap-4 border-b border-border/60 px-6 pt-6 pb-4">
            <div className="min-w-0">
              <DialogPrimitive.Title className="truncate text-lg font-semibold tracking-tight text-foreground">
                Manage user
              </DialogPrimitive.Title>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {detail?.fullname ?? "Loading profile…"}
              </p>
            </div>

            <DialogPrimitive.Close
              className={cn(
                ui.compose.glassButton("sm", "size-9 rounded-full px-0"),
              )}
              aria-label="Close"
            >
              <X className="size-4" aria-hidden />
            </DialogPrimitive.Close>
          </header>

          {isLoading && !detail ? (
            <div className={`${ui.layout.flex.center} min-h-[40vh] flex-1`}>
              <Loader2
                className="size-6 animate-spin text-muted-foreground"
                aria-hidden
              />
            </div>
          ) : error && !detail ? (
            <div
              className={cn(
                ui.compose.card("lg", "m-6 flex flex-col items-center gap-3 border-dashed text-center"),
              )}
            >
              <p className="text-sm text-muted-foreground">{error}</p>
              <button
                type="button"
                onClick={onRetry}
                className={ui.compose.button("outline", "sm")}
              >
                <RotateCw className="size-3.5" aria-hidden />
                Retry
              </button>
            </div>
          ) : detail && userId ? (
            <>
              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                <SheetSection title="Identity">
                  <ProfileIdentityCard
                    profile={toProfileIdentity(detail)}
                    avatarSlot={
                      canUpdate ? (
                        <ProfileAvatarControl
                          fullname={detail.fullname}
                          avatarUrl={detail.avatarUrl}
                          avatarRevision={avatarRevision}
                          isUploading={isUploadingAvatar}
                          allowUpload={canUpdate}
                          className="size-16 shrink-0"
                          onUpload={async (file) => {
                            await onUploadAvatar(userId, file);
                          }}
                        />
                      ) : undefined
                    }
                  />

                  <div className="mt-3 flex justify-start">
                    <span className={getUserStatusBadgeClass(lifecycle)}>
                      {getUserStatusLabel(lifecycle)}
                    </span>
                  </div>

                  {canUpdate ? (
                    <div className="mt-5 flex flex-col gap-5 border-t border-border/40 pt-5">
                      <div className={ui.layout.stack.sm}>
                        <Label htmlFor="managed-user-fullname" className={profileLabelClass}>
                          Full name
                        </Label>
                        <Input
                          id="managed-user-fullname"
                          value={fullname}
                          onChange={(event) => setFullname(event.target.value)}
                          disabled={isUpdating}
                          placeholder="Awaiting value"
                          className={profileFieldClass}
                        />
                      </div>

                      <div className={ui.layout.stack.sm}>
                        <Label htmlFor="managed-user-email" className={profileLabelClass}>
                          Email
                        </Label>
                        <Input
                          id="managed-user-email"
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          disabled={isUpdating}
                          placeholder="Not set"
                          maxLength={100}
                          className={profileFieldClass}
                        />
                      </div>

                      <div className={ui.layout.stack.sm}>
                        <Label htmlFor="managed-user-phone" className={profileLabelClass}>
                          Phone number
                        </Label>
                        <PhonePrefixInput
                          id="managed-user-phone"
                          value={phone}
                          onChange={setPhone}
                          disabled={isUpdating}
                        />
                        {phone.length > 0 && phone.length < 9 ? (
                          <p className={cn("text-xs", ui.typography.text.destructive)}>
                            Enter a valid 9-digit phone number.
                          </p>
                        ) : null}
                      </div>

                      <div className={ui.layout.stack.sm}>
                        <Label htmlFor="managed-user-national-id" className={profileLabelClass}>
                          National ID
                        </Label>
                        <Input
                          id="managed-user-national-id"
                          value={nationalId}
                          onChange={(event) =>
                            setNationalId(event.target.value.toUpperCase())
                          }
                          disabled={isUpdating}
                          placeholder="Not set"
                          className={profileFieldClass}
                        />
                      </div>

                      <div className={ui.layout.stack.sm}>
                        <Label className={profileLabelClass}>Gender</Label>
                        <GenderSelector
                          genders={genders}
                          value={genderId}
                          onChange={setGenderId}
                          disabled={isUpdating}
                          isLoading={lookupsLoading}
                          idPrefix="managed-user-gender"
                          name="managedUserGenderId"
                        />
                      </div>

                      <div className={ui.layout.stack.sm}>
                        <Label htmlFor="managed-user-district" className={profileLabelClass}>
                          District
                        </Label>
                        <select
                          id="managed-user-district"
                          value={districtId}
                          onChange={(event) => setDistrictId(event.target.value)}
                          disabled={isUpdating || lookupsLoading}
                          className={profileSelectClass}
                        >
                          <option value="">
                            {lookupsLoading ? "Loading…" : "Select district"}
                          </option>
                          {districts.map((district) => (
                            <option key={district.id} value={String(district.id)}>
                              {district.districtName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border/40 pt-5">
                      <ReadOnlyField label="Phone" value={detail.phone ?? ""} />
                      <ReadOnlyField label="National ID" value={detail.nationalId ?? ""} />
                      <ReadOnlyField label="Gender" value={genderLabel} />
                      <ReadOnlyField label="District" value={districtLabel} />
                    </div>
                  )}
                </SheetSection>

                {canUpdate ? (
                  <SheetSection
                    title="Role privileges"
                    description="Select the roles this user should hold."
                  >
                    <RoleAssignmentPicker
                      roles={roles}
                      selectedRoleIds={roleIds}
                      onChange={setRoleIds}
                      disabled={isUpdating}
                      minSelection={1}
                    />
                  </SheetSection>
                ) : null}

                <ManagedUserOperationsPanel
                  userId={userId}
                  detail={detail}
                  pendingAction={pendingAction}
                  onRegenerateRecovery={onRegenerateRecovery}
                  onTerminateSessions={onTerminateSessions}
                  onToggleBlock={onToggleBlock}
                  onSoftDelete={onSoftDelete}
                  onRestore={onRestore}
                />
              </div>

              {canUpdate && isDirty ? (
                <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-border/60 bg-muted/30 px-6 py-4 dark:bg-zinc-950/80">
                  <button
                    type="button"
                    onClick={resetFormFromDetail}
                    disabled={isUpdating}
                    className={ui.compose.button("ghost", "md")}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSave()}
                    disabled={isUpdating || roleIds.length < 1}
                    className={ui.compose.button("brand", "md", "min-w-36")}
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        Saving…
                      </>
                    ) : (
                      <>
                        <Save className="size-4" aria-hidden />
                        Save changes
                      </>
                    )}
                  </button>
                </footer>
              ) : null}
            </>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
