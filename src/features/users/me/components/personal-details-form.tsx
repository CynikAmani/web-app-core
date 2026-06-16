"use client";

import { useState } from "react";
import { Lock, RotateCcw, Save } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Badge } from "@/shared/components/ui/badge";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import { GenderSelector } from "@/features/users";
import { ProfileSaveDialog } from "@/features/users/me/components/dialogs/profile-save-dialog";
import type { PersonalDetailsDraft } from "@/features/users/me/store/me.store";
import type { MeProfile } from "@/features/users/me/types/me.types";
import { isPersonalDraftDirty } from "@/features/users/me/utils/profile-draft.util";

const SYSTEM_MANAGED_HINT = "Managed by system configuration.";
const fieldClass = cn(ui.compose.input(), "h-10");
const fieldLockedClass = cn(fieldClass, "cursor-not-allowed opacity-60");
const selectClass = cn(
  fieldClass,
  "appearance-none bg-secondary text-foreground",
  "dark:bg-input/30 dark:text-foreground",
);

interface PersonalDetailsFormProps {
  profile: MeProfile;
  draft: PersonalDetailsDraft;
  isSuperAdmin: boolean;
  isSaving: boolean;
  onPatch: (patch: Partial<PersonalDetailsDraft>) => void;
  onReset: () => void;
  onSave: () => Promise<boolean> | void;
}

function SystemManagedBadge() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className="ml-1.5 h-5 gap-1 px-1.5 text-[10px]">
            <Lock className="size-2.5" aria-hidden />
            System
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="top">{SYSTEM_MANAGED_HINT}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function FormField({
  id,
  label,
  locked,
  children,
}: {
  id: string;
  label: string;
  locked?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={ui.layout.stack.sm}>
      <Label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
        {locked && <SystemManagedBadge />}
      </Label>
      {children}
    </div>
  );
}

export function PersonalDetailsForm({
  profile,
  draft,
  isSuperAdmin,
  isSaving,
  onPatch,
  onReset,
  onSave,
}: PersonalDetailsFormProps) {
  const { genders, districts, isLoading: lookupsLoading } = useLookups();
  const fieldsLocked = isSuperAdmin;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isDirty = isPersonalDraftDirty(profile, draft);

  return (
    <>
      <form
        className={ui.layout.stack.lg}
        onSubmit={(event) => {
          event.preventDefault();
          if (fieldsLocked || !isDirty) return;
          setConfirmOpen(true);
        }}
      >
        {isSuperAdmin && (
          <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
            Personal details are locked for Super Admin accounts.{" "}
            {SYSTEM_MANAGED_HINT} Avatar and password can still be updated.
          </p>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
            <Label htmlFor="me-username" className="text-sm text-muted-foreground">
              Username
            </Label>
            <Input
              id="me-username"
              value={profile.userId}
              readOnly
              disabled
              className={fieldLockedClass}
            />
            <p className="text-[11px] text-muted-foreground">
              Your primary sign-in identifier. This cannot be changed.
            </p>
          </div>

          <FormField id="me-fullname" label="Full name" locked={fieldsLocked}>
            <Input
              id="me-fullname"
              value={draft.fullname}
              onChange={(e) => onPatch({ fullname: e.target.value })}
              disabled={fieldsLocked || isSaving}
              className={fieldsLocked ? fieldLockedClass : fieldClass}
              required
            />
          </FormField>

          <FormField id="me-email" label="Email" locked={fieldsLocked}>
            <Input
              id="me-email"
              type="email"
              autoComplete="email"
              value={draft.email}
              onChange={(e) => onPatch({ email: e.target.value })}
              disabled={fieldsLocked || isSaving}
              placeholder="Not set"
              className={fieldsLocked ? fieldLockedClass : fieldClass}
            />
          </FormField>

          <FormField id="me-phone" label="Phone" locked={fieldsLocked}>
            <Input
              id="me-phone"
              type="tel"
              autoComplete="tel"
              value={draft.phone}
              onChange={(e) => onPatch({ phone: e.target.value })}
              disabled={fieldsLocked || isSaving}
              className={fieldsLocked ? fieldLockedClass : fieldClass}
            />
          </FormField>

          <FormField id="me-national-id" label="National ID" locked={fieldsLocked}>
            <Input
              id="me-national-id"
              value={draft.nationalId}
              onChange={(e) => onPatch({ nationalId: e.target.value })}
              disabled={fieldsLocked || isSaving}
              className={fieldsLocked ? fieldLockedClass : fieldClass}
            />
          </FormField>
        </div>

        <div className={ui.layout.stack.sm}>
          <Label className="text-sm text-muted-foreground">
            Gender
            {fieldsLocked && <SystemManagedBadge />}
          </Label>
          <GenderSelector
            genders={genders}
            value={draft.genderId}
            onChange={(genderId) => onPatch({ genderId })}
            disabled={fieldsLocked || isSaving}
            isLoading={lookupsLoading}
            idPrefix="me-gender"
            name="meGenderId"
          />
        </div>

        <FormField id="me-district" label="District" locked={fieldsLocked}>
          <select
            id="me-district"
            value={draft.districtId}
            onChange={(e) => onPatch({ districtId: e.target.value })}
            disabled={fieldsLocked || isSaving || lookupsLoading}
            className={fieldsLocked ? fieldLockedClass : selectClass}
          >
            <option value="" className="bg-background text-foreground">
              {lookupsLoading ? "Loading…" : "Select district"}
            </option>
            {districts.map((district) => (
              <option
                key={district.id}
                value={String(district.id)}
                className="bg-background text-foreground"
              >
                {district.districtName}
              </option>
            ))}
          </select>
        </FormField>

        {!fieldsLocked && (
          <div className={ui.layout.stack.sm}>
            {isDirty && (
              <p className={cn("text-xs", ui.typography.text.secondary)}>
                Unsaved changes
              </p>
            )}
            <div className="flex flex-row items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onReset}
                disabled={isSaving || !isDirty}
                className={ui.compose.button("outline", "md")}
              >
                <RotateCcw className="size-4" aria-hidden />
                Reset
              </button>
              <button
                type="submit"
                disabled={isSaving || lookupsLoading || !isDirty}
                className={ui.compose.button("brand", "md")}
              >
                <Save className="size-4" aria-hidden />
                {isSaving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        )}
      </form>

      <ProfileSaveDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        profile={profile}
        draft={draft}
        isSaving={isSaving}
        onConfirm={async () => {
          const result = await onSave();
          if (result !== false) setConfirmOpen(false);
        }}
      />
    </>
  );
}
