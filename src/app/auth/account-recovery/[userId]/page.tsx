import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/core/auth";
import { AccountAccessPasswordForm } from "@/core/auth/components/account-access/AccountAccessPasswordForm";

export const metadata: Metadata = {
  title: "Reset your password",
};

export default function AccountRecoveryPage() {
  return (
    <Suspense fallback={null}>
      <AuthShell>
        <AccountAccessPasswordForm flow="recovery" />
      </AuthShell>
    </Suspense>
  );
}
