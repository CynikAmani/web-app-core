import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/core/auth";
import { AccountAccessPasswordForm } from "@/core/auth/components/account-access/AccountAccessPasswordForm";

export const metadata: Metadata = {
  title: "Setup your account",
};

export default function AccountSetupPage() {
  return (
    <Suspense fallback={null}>
      <AuthShell>
        <AccountAccessPasswordForm flow="setup" />
      </AuthShell>
    </Suspense>
  );
}
