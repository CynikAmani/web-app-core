import { GenderSelector } from "@/features/users";
import { SignUpField } from "./SignUpField";
import { signUpInputClass, signUpSelectClass } from "./sign-up.styles";
import type { StepProfileProps } from "./sign-up.types";

export function StepProfile({
  form,
  patchForm,
  genders,
  districts,
  lookupsLoading,
  isPending,
}: StepProfileProps) {
  const disabled = isPending || lookupsLoading;

  return (
    <div className="space-y-4">
      <SignUpField label="Full Name" htmlFor="fullName">
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          className={signUpInputClass}
          value={form.fullName}
          onChange={(e) => patchForm({ fullName: e.target.value })}
          required
          disabled={disabled}
        />
      </SignUpField>

      <SignUpField label="Gender" bare>
        <GenderSelector
          genders={genders}
          value={form.genderId}
          onChange={(genderId) => patchForm({ genderId })}
          disabled={disabled}
          isLoading={lookupsLoading}
          idPrefix="signup-gender"
          name="genderId"
        />
      </SignUpField>

      <SignUpField label="District" htmlFor="districtId">
        <select
          id="districtId"
          className={signUpSelectClass}
          value={form.districtId}
          onChange={(e) => patchForm({ districtId: e.target.value })}
          required
          disabled={disabled}
        >
          <option value="">
            {lookupsLoading ? "Loading districts..." : "Select district"}
          </option>
          {districts.map((district) => (
            <option key={district.id} value={String(district.id)}>
              {district.districtName}
            </option>
          ))}
        </select>
      </SignUpField>
    </div>
  );
}
