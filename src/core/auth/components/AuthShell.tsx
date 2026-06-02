"use client";

import { useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/core/theme/ThemeProvider";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AuthCardWrapper } from "./AuthCardWrapper";
import { SignInForm } from "./SignInForm";
import { SignUpForm } from "./SignUpForm";

type AuthView = "signin" | "signup";

interface AuthShellProps {
  children?: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  const { theme, toggleTheme } = useTheme();
  const [view, setView] = useState<AuthView>("signin");

  const isSignIn = view === "signin";

  return (
    <div className="auth-shell relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-brand/8 via-background to-background"
        aria-hidden
      />

      <button
        type="button"
        onClick={toggleTheme}
        className={cn(
          ui.compose.button("outline", "sm"),
          "absolute right-4 top-4 z-10 gap-2",
        )}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? (
          <Sun className="size-4" aria-hidden />
        ) : (
          <Moon className="size-4" aria-hidden />
        )}
      </button>

      <div className="relative z-10 flex w-full justify-center">
        {children ?? (
          <AuthCardWrapper
            title={isSignIn ? "Welcome back" : "Create your account"}
            description={
              isSignIn
                ? "Sign in to access your workspace"
                : "Join Keep and start capturing ideas"
            }
          >
            {isSignIn ? (
              <SignInForm onSwitchToSignUp={() => setView("signup")} />
            ) : (
              <SignUpForm onSwitchToSignIn={() => setView("signin")} />
            )}
          </AuthCardWrapper>
        )}
      </div>
    </div>
  );
}
