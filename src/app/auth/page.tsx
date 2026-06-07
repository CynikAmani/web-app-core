import { Suspense } from "react";
import { AuthShell } from "@/core/auth";

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthShell />
    </Suspense>
  );
}
