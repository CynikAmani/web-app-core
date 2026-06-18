"use client";

import { ChevronRight } from "lucide-react";
import { authPrimaryButtonLgClass } from "@/core/auth/components/auth-form.styles";
import { PhonePrefixInput } from "@/core/auth/components/PhonePrefixInput";
import { AccountSetupIdentityCard } from "@/core/auth/google/onboarding/components/AccountSetupIdentityCard";
import type { AccountSetupPersonalDraft } from "@/core/auth/google/onboarding/types/account-setup.types";
import {
  profileFieldClass,
  profileLabelClass,
  profileSelectClass,
} from "@/features/users/components/profile-form.styles";
import { GenderSelector } from "@/features/users";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import type { MeProfile } from "@/features/users/me/types/me.types";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AccountSetupPersonalStepProps {
  profile: MeProfile;
  draft: AccountSetupPersonalDraft;
  isSaving: boolean;
  onPatch: (patch: Partial<AccountSetupPersonalDraft>) => void;
  onContinue: () => void;
}

export function AccountSetupPersonalStep({
  profile,
  draft,
  isSaving,
  onPatch,
  onContinue,
}: AccountSetupPersonalStepProps) {
  const { genders, districts, isLoading: lookupsLoading } = useLookups();

  return (
    <form
      className={ui.layout.stack.lg}
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
    >
      <AccountSetupIdentityCard profile={profile} />

      <div className={ui.layout.stack.sm}>
        <h2 className={ui.typography.heading.sm}>Complete your registration</h2>
        <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
          We need a few more details to activate your customer account.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
          <Label htmlFor="setup-national-id" className={profileLabelClass}>
            National ID
          </Label>
          <Input
            id="setup-national-id"
            value={draft.nationalId}
            onChange={(e) =>
              onPatch({ nationalId: e.target.value.toUpperCase() })
            }
            disabled={isSaving}
            className={profileFieldClass}
            required
          />
        </div>

        <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
          <Label htmlFor="setup-phone" className={profileLabelClass}>
            Phone number
          </Label>
          <PhonePrefixInput
            id="setup-phone"
            value={draft.phone}
            onChange={(phone) => onPatch({ phone })}
            disabled={isSaving}
            required
          />
          {draft.phone.length > 0 && draft.phone.length < 9 ? (
            <p className={cn("text-xs", ui.typography.text.destructive)}>
              Enter a valid 9-digit phone number.
            </p>
          ) : null}
        </div>

        <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
          <Label htmlFor="setup-district" className={profileLabelClass}>
            District
          </Label>
          <select
            id="setup-district"
            value={draft.districtId}
            onChange={(e) => onPatch({ districtId: e.target.value })}
            disabled={isSaving || lookupsLoading}
            className={profileSelectClass}
            required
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

      <div className={ui.layout.stack.sm}>
        <Label className={profileLabelClass}>Gender</Label>
        <GenderSelector
          genders={genders}
          value={draft.genderId}
          onChange={(genderId) => onPatch({ genderId })}
          disabled={isSaving}
          isLoading={lookupsLoading}
          idPrefix="setup-gender"
          name="setupGenderId"
        />
      </div>

      <button
        type="submit"
        disabled={isSaving || lookupsLoading}
        className={cn(authPrimaryButtonLgClass, "h-11 w-full gap-2")}
      >
        {isSaving ? "Saving…" : "Continue to security"}
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
