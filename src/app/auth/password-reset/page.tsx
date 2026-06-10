import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/core/auth";
import { PasswordResetWizard } from "@/core/auth/components/password-reset/PasswordResetWizard";

export const metadata: Metadata = {
  title: "Reset password",
};

export default function PasswordResetPage() {
  return (
    <Suspense fallback={null}>
      <AuthShell>
        <PasswordResetWizard />
      </AuthShell>
    </Suspense>
  );
}
