"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  ACCOUNT_SETUP_PATH,
  unauthorizedHref,
} from "@/core/auth/config/auth.routes";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import { isProfileIncomplete } from "@/core/auth/utils/profile-completion.util";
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
  const { user, isAuthenticated, isLoading } = useAuthSession();

  const profileIncomplete = user ? isProfileIncomplete(user) : false;
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(unauthorizedHref("sign_in_required"));
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (
      !isLoading &&
      isAuthenticated &&
      profileIncomplete
    ) {
      router.replace(ACCOUNT_SETUP_PATH);
    }
  }, [
    isAuthenticated,
    isLoading,
    profileIncomplete,
    router,
  ]);

  if (isLoading) {
    return <>{fallback}</>;
  }

  if (!isAuthenticated) {
    return null;
  }

  if (profileIncomplete) {
    return null;
  }

  return <>{children}</>;
}
