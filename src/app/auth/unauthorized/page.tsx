import { Suspense } from "react";
import { AuthShell, UnauthorizedView } from "@/core/auth";

export default function UnauthorizedPage() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <UnauthorizedView />
      </Suspense>
    </AuthShell>
  );
}
