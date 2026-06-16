"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import {
  ACCOUNT_SETUP_PATH,
  unauthorizedHref,
} from "@/core/auth/config/auth.routes";
import { OAUTH_DASHBOARD_PATH } from "@/core/auth/google/config/google-oauth.config";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import { isProfileIncomplete } from "@/core/auth/utils/profile-completion.util";

interface AccountSetupGuardProps {
  children: ReactNode;
}

function AccountSetupFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-400">
      <Loader2 className="size-8 animate-spin" aria-hidden />
      <p className="mt-4 text-sm tracking-wide">Preparing your setup…</p>
    </div>
  );
}

export function AccountSetupGuard({ children }: AccountSetupGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuthSession();

  const profileIncomplete = user ? isProfileIncomplete(user) : false;

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(unauthorizedHref("sign_in_required"));
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && !profileIncomplete) {
      router.replace(OAUTH_DASHBOARD_PATH);
    }
  }, [isAuthenticated, isLoading, profileIncomplete, router]);

  if (isLoading) {
    return <AccountSetupFallback />;
  }

  if (!isAuthenticated || !profileIncomplete) {
    return null;
  }

  return <>{children}</>;
}

export { ACCOUNT_SETUP_PATH };
