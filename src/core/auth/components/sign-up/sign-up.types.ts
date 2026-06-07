import type { SignUpFormState } from "@/core/auth/types/auth.types";
import type { District, Gender } from "@/features/lookups/types";

export interface SignUpStepBaseProps {
  form: SignUpFormState;
  patchForm: (patch: Partial<SignUpFormState>) => void;
  isPending: boolean;
}

export interface StepProfileProps extends SignUpStepBaseProps {
  genders: Gender[];
  districts: District[];
  lookupsLoading: boolean;
}

export interface StepContactProps extends SignUpStepBaseProps {
  onEmailChange: (email: string) => void;
  emailHint: string | null;
}

export interface StepCredentialsProps extends SignUpStepBaseProps {
  onUseEmailAsUsernameChange: (checked: boolean) => void;
  isPasswordValid: boolean;
}
