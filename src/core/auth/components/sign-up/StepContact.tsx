import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { PhonePrefixInput } from "@/core/auth/components/PhonePrefixInput";
import { SignUpField } from "./SignUpField";
import { signUpInputClass } from "./sign-up.styles";
import type { StepContactProps } from "./sign-up.types";

export function StepContact({
  form,
  patchForm,
  onEmailChange,
  emailHint,
  isPending,
}: StepContactProps) {
  return (
    <div className="space-y-4">
      <SignUpField label="National ID Number" htmlFor="nationalId">
        <input
          id="nationalId"
          type="text"
          autoComplete="off"
          className={signUpInputClass}
          value={form.nationalId}
          onChange={(e) => patchForm({ nationalId: e.target.value.toUpperCase() })}
          required
          disabled={isPending}
        />
      </SignUpField>

      <SignUpField label="Phone Number" htmlFor="phone" bare>
        <PhonePrefixInput
          id="phone"
          value={form.phone}
          onChange={(phone) => patchForm({ phone })}
          disabled={isPending}
          required
        />
      </SignUpField>

      <SignUpField
        label="Email Address"
        htmlFor="email"
        hint={
          emailHint ? (
            <p className={cn("text-xs", ui.typography.text.destructive)}>{emailHint}</p>
          ) : null
        }
      >
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={cn(signUpInputClass, emailHint && ui.compose.input("error"))}
          value={form.email}
          onChange={(e) => onEmailChange(e.target.value)}
          required
          disabled={isPending}
          aria-invalid={Boolean(emailHint)}
        />
      </SignUpField>
    </div>
  );
}
