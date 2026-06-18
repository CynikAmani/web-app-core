import type { Metadata } from "next";
import { AuthShell } from "@/core/auth";
import { GoogleCallbackHandler } from "@/core/auth/google";

export const metadata: Metadata = {
  title: "Signing in",
};

export default function AuthCallbackPage() {
  return (
    <AuthShell bare>
      <GoogleCallbackHandler />
    </AuthShell>
  );
}
