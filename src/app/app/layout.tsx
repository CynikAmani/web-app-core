import { AuthGuard } from "@/core/auth";
import { AppLayout } from "@/shared/components/layout";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <AppLayout>{children}</AppLayout>
    </AuthGuard>
  );
}
