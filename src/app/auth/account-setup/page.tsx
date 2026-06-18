import type { Metadata } from "next";
import { AuthShell, AccountSetupGuard } from "@/core/auth";
import { AccountSetupWizard } from "@/core/auth/google/onboarding";

export const metadata: Metadata = {
  title: "Complete your account",
};

export default function OAuthAccountSetupPage() {
  return (
    <AccountSetupGuard>
      <AuthShell>
        <AccountSetupWizard />
      </AuthShell>
    </AccountSetupGuard>
  );
}
