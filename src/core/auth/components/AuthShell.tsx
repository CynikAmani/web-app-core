"use client";

import { useCallback, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/core/theme/ThemeProvider";
import {
  authViewFromSearchParams,
  type AuthView,
} from "@/core/auth/config/auth.routes";
import { cn } from "@/shared/utils/cn";
import { AuthBrandMark } from "./AuthBrandMark";
import { AuthCardWrapper } from "./AuthCardWrapper";
import { authSurfaceButtonClass } from "./auth-form.styles";
import { SignInForm } from "./SignInForm";
import { SignUpForm } from "./SignUpForm";

interface AuthShellProps {
  children?: ReactNode;
  /** Full-viewport centered content without the auth card width cap (e.g. OAuth callback). */
  bare?: boolean;
}

export function AuthShell({ children, bare = false }: AuthShellProps) {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const view = authViewFromSearchParams(searchParams);
  const isSignIn = view === "signin";

  const setView = useCallback(
    (next: AuthView) => {
      const params = new URLSearchParams(searchParams.toString());

      if (next === "signup") {
        params.set("mode", "signup");
      } else {
        params.delete("mode");
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <div
        className="auth-dot-grid pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-[12%] size-112 rounded-full bg-brand/10 blur-3xl dark:bg-brand/[0.14]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-[8%] size-80 rounded-full bg-emerald-500/[0.07] blur-3xl dark:bg-emerald-400/[0.06]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.08),transparent_50%)] dark:bg-[radial-gradient(ellipse_90%_70%_at_50%_-20%,hsl(var(--brand)/0.14),transparent_55%)]"
        aria-hidden
      />

      <div className="absolute left-0 top-0 z-10 flex w-full items-center justify-between px-6 py-4">
        <AuthBrandMark />
        <button
          type="button"
          onClick={toggleTheme}
          className={cn(
            authSurfaceButtonClass,
            "gap-2 bg-background/60 backdrop-blur-md dark:bg-background dark:backdrop-blur-md",
          )}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="size-4" aria-hidden />
          ) : (
            <Moon className="size-4" aria-hidden />
          )}
        </button>
      </div>

      <div
        className={cn(
          "relative z-10 w-full px-6 py-10",
          bare
            ? "flex min-h-[calc(100vh-4.5rem)] flex-col items-center justify-center"
            : "max-w-md sm:max-w-lg lg:max-w-xl",
        )}
      >
        {children ??
          (isSignIn ? (
            <SignInForm onSwitchToSignUp={() => setView("signup")} />
          ) : (
            <AuthCardWrapper
              title="Create your account"
              description="Join Xander Creditors and access your workspace"
            >
              <SignUpForm onSwitchToSignIn={() => setView("signin")} />
            </AuthCardWrapper>
          ))}
      </div>
    </div>
  );
}
