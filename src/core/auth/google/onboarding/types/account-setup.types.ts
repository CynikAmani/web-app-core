export type AccountSetupStep = 1 | 2;

export interface AccountSetupPersonalDraft {
  nationalId: string;
  phone: string;
  genderId: string;
  districtId: string;
}

export interface AccountSetupPasswordDraft {
  newPassword: string;
  confirmPassword: string;
}

export const EMPTY_ACCOUNT_SETUP_PERSONAL: AccountSetupPersonalDraft = {
  nationalId: "",
  phone: "",
  genderId: "",
  districtId: "",
};

export const EMPTY_ACCOUNT_SETUP_PASSWORD: AccountSetupPasswordDraft = {
  newPassword: "",
  confirmPassword: "",
};
