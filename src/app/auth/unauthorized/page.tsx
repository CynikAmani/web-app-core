import { AuthShell, UnauthorizedView } from "@/core/auth";

export default function UnauthorizedPage() {
  return (
    <AuthShell>
      <UnauthorizedView />
    </AuthShell>
  );
}
