"use client";

import { ChevronRight } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { PhonePrefixInput } from "@/core/auth/components/PhonePrefixInput";
import { GenderSelector } from "@/features/users";
import { useLookups } from "@/features/lookups/hooks/useLookups";
import { AccountSetupIdentityCard } from "@/core/auth/google/onboarding/components/AccountSetupIdentityCard";
import type { AccountSetupPersonalDraft } from "@/core/auth/google/onboarding/types/account-setup.types";
import type { MeProfile } from "@/features/users/me/types/me.types";

const fieldClass = cn(
  ui.compose.input(),
  "h-11 border-slate-700/80 bg-slate-900/60 text-slate-100 placeholder:text-slate-500",
);
const selectClass = cn(
  fieldClass,
  "appearance-none",
);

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
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
    >
      <AccountSetupIdentityCard profile={profile} />

      <div className="space-y-1">
        <h2 className="text-base font-semibold text-slate-100">
          Complete your registration
        </h2>
        <p className="text-sm leading-relaxed text-slate-400">
          We need a few more details to activate your customer account.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
          <Label htmlFor="setup-national-id" className="text-sm text-slate-400">
            National ID
          </Label>
          <Input
            id="setup-national-id"
            value={draft.nationalId}
            onChange={(e) =>
              onPatch({ nationalId: e.target.value.toUpperCase() })
            }
            disabled={isSaving}
            className={fieldClass}
            required
          />
        </div>

        <div className={cn(ui.layout.stack.sm, "sm:col-span-2")}>
          <Label htmlFor="setup-phone" className="text-sm text-slate-400">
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
            <p className="text-xs text-red-400">
              Enter a valid 9-digit phone number.
            </p>
          ) : null}
        </div>

        <div className={ui.layout.stack.sm}>
          <Label htmlFor="setup-district" className="text-sm text-slate-400">
            District
          </Label>
          <select
            id="setup-district"
            value={draft.districtId}
            onChange={(e) => onPatch({ districtId: e.target.value })}
            disabled={isSaving || lookupsLoading}
            className={selectClass}
            required
          >
            <option value="" className="bg-slate-900 text-slate-100">
              {lookupsLoading ? "Loading…" : "Select district"}
            </option>
            {districts.map((district) => (
              <option
                key={district.id}
                value={String(district.id)}
                className="bg-slate-900 text-slate-100"
              >
                {district.districtName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={ui.layout.stack.sm}>
        <Label className="text-sm text-slate-400">Gender</Label>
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
        className={cn(
          ui.compose.button("brand", "lg"),
          "h-11 w-full gap-2 shadow-lg shadow-brand/20",
        )}
      >
        {isSaving ? "Saving…" : "Continue to security"}
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
