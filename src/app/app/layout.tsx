import { ProtectedRoute } from "@/core/auth";
import { AppLayout } from "@/shared/components/layout/AppLayout";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  );
}
