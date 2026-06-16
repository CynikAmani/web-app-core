import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/core/auth";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function AuthLoginPage() {
  return (
    <Suspense fallback={null}>
      <AuthShell />
    </Suspense>
  );
}
