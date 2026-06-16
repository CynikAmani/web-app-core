import type { AccountAccessFlow } from "@/core/auth/types/account-access.types";

export interface AccountAccessCopy {
  eyebrow: string;
  title: string;
  description: string;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successDescription: string;
}

export const ACCOUNT_ACCESS_COPY: Record<AccountAccessFlow, AccountAccessCopy> =
  {
    setup: {
      eyebrow: "Welcome",
      title: "Setup Your Account",
      description:
        "Choose a secure password to activate your account and sign in.",
      submitLabel: "Set Password",
      submittingLabel: "Setting password…",
      successTitle: "Account ready",
      successDescription:
        "Your password has been set. You can now sign in with your credentials.",
    },
    recovery: {
      eyebrow: "Account recovery",
      title: "Reset Your Password",
      description:
        "Choose a new password to regain access to your account.",
      submitLabel: "Update Password",
      submittingLabel: "Updating password…",
      successTitle: "Password updated",
      successDescription:
        "Your new credentials are ready to use.",
    },
  };
