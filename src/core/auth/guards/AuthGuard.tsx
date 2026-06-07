"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { UNAUTHORIZED_PATH } from "@/core/auth/config/auth.routes";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import { AuthSessionFallback } from "./AuthSessionFallback";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AuthGuard({
  children,
  fallback = <AuthSessionFallback />,
}: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthSession();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(UNAUTHORIZED_PATH);
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <>{fallback}</>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
