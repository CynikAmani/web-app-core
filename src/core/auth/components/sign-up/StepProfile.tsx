import { cn } from "@/shared/utils/cn";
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

      <fieldset className="space-y-1.5" disabled={disabled}>
        <legend className="text-[13px] font-medium text-foreground">Gender</legend>
        {lookupsLoading ? (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" aria-busy="true" aria-label="Loading gender options">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="flex h-11 items-center gap-3 rounded-xl border border-border/30 bg-muted/20 px-3.5"
              >
                <div className="auth-skeleton-pulse size-[1.125rem] shrink-0 rounded-full bg-muted/80" />
                <div
                  className="auth-skeleton-pulse h-2.5 rounded-full bg-muted/80"
                  style={{ width: `${52 + index * 12}%` }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {genders.map((gender, index) => {
              const inputId = `gender-${gender.genderId}`;
              const genderId = String(gender.genderId);
              const isSelected = form.genderId === genderId;

              return (
                <label
                  key={gender.genderId}
                  htmlFor={inputId}
                  className={cn(
                    "group relative cursor-pointer select-none",
                    disabled && "pointer-events-none opacity-50",
                  )}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name="genderId"
                    value={genderId}
                    checked={isSelected}
                    onChange={() => patchForm({ genderId })}
                    required={index === 0}
                    disabled={disabled}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "flex h-11 items-center gap-3 rounded-xl border px-3.5 transition-all duration-200",
                      "border-border/80 bg-background/60",
                      "hover:border-brand/30 hover:bg-brand/[0.03]",
                      "peer-focus-visible:ring-2 peer-focus-visible:ring-brand/25",
                      "peer-checked:border-brand/50 peer-checked:bg-brand/[0.07] peer-checked:shadow-[inset_0_0_0_1px_hsl(var(--brand)/0.14)]",
                    )}
                  >
                    <span
                      className={cn(
                        "relative flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
                        "border-muted-foreground/35 bg-background",
                        "group-has-[:checked]:border-brand group-has-[:checked]:bg-brand",
                        "group-has-[:checked]:shadow-[0_0_0_3px_hsl(var(--brand)/0.12)]",
                      )}
                      aria-hidden
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full bg-primary-foreground transition-all duration-200",
                          isSelected ? "scale-100 opacity-100" : "scale-0 opacity-0",
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        "text-[13px] font-medium transition-colors duration-200",
                        isSelected ? "text-brand" : "text-foreground",
                      )}
                    >
                      {gender.gender}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </fieldset>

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
