import type { Metadata } from "next";
import { AccountSetupGuard } from "@/core/auth";
import {
  AccountSetupShell,
  AccountSetupWizard,
} from "@/core/auth/google/onboarding";

export const metadata: Metadata = {
  title: "Complete your account",
};

export default function OAuthAccountSetupPage() {
  return (
    <AccountSetupGuard>
      <AccountSetupShell>
        <AccountSetupWizard />
      </AccountSetupShell>
    </AccountSetupGuard>
  );
}
