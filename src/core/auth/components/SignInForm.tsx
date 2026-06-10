"use client";

import Link from "next/link";
import { Lock, User } from "lucide-react";
import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  authGhostLinkClass,
  authInputSurfaceClass,
  authPasswordInputClass,
  authPrimaryButtonLgClass,
} from "@/core/auth/components/auth-form.styles";
import { PasswordInput } from "@/core/auth/components/PasswordInput";
import { PASSWORD_RESET_PATH } from "@/core/auth/config/auth.routes";
import { useSignInForm } from "@/core/auth/hooks/useSignInForm";

interface SignInFormProps {
  onSwitchToSignUp?: () => void;
}

export function SignInForm({ onSwitchToSignUp }: SignInFormProps) {
  const {
    identity,
    setIdentity,
    password,
    setPassword,
    onSubmit,
    isPending,
    error,
  } = useSignInForm();

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="relative rounded-2xl bg-linear-to-b from-zinc-200/60 via-zinc-200/40 to-zinc-200/20 p-px shadow-[0_8px_40px_-12px_rgba(0,0,0,0.04)] dark:from-brand/25 dark:via-border/40 dark:to-border/20 dark:shadow-[0_8px_40px_-12px_hsl(var(--brand)/0.20)]">
        <div className="overflow-hidden rounded-[calc(var(--radius-2xl)-1px)] bg-card/90 backdrop-blur-xl">
          <div
            className="h-px w-full bg-linear-to-r from-transparent via-brand/15 to-transparent dark:via-brand/50"
            aria-hidden
          />

          <div className="p-6 sm:p-7">
            <header className="mb-7 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Secure access
              </p>
              <h1 className={ui.typography.heading.lg}>Welcome back</h1>
              <p className={cn("max-w-[28ch] text-sm leading-relaxed", ui.typography.text.secondary)}>
                Enter your credentials to access your account
              </p>
            </header>

            <form onSubmit={onSubmit} className="space-y-6">
              {error && (
                <div
                  className="rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
                  role="alert"
                >
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="identity" className="text-[0.8125rem] font-medium">
                    Email or username
                  </Label>
                  <div className="group relative">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-brand"
                      aria-hidden
                    />
                    <input
                      id="identity"
                      type="text"
                      autoComplete="username"
                      placeholder="username or email"
                      className={cn(ui.compose.input(), "h-11 pl-10", authInputSurfaceClass)}
                      value={identity}
                      onChange={(e) => setIdentity(e.target.value)}
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-[0.8125rem] font-medium">
                      Password
                    </Label>
                    <Link
                      href={PASSWORD_RESET_PATH}
                      className="text-xs font-medium text-brand transition-colors duration-200 hover:text-brand-dark hover:underline underline-offset-4"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="group relative">
                    <Lock
                      className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-brand"
                      aria-hidden
                    />
                    <PasswordInput
                      id="password"
                      autoComplete="current-password"
                      className={cn(authPasswordInputClass, "[&_input]:pl-10")}
                      value={password}
                      onChange={setPassword}
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className={cn(authPrimaryButtonLgClass, "w-full")}
                disabled={isPending}
              >
                {isPending ? "Signing in..." : "Sign In"}
              </button>

              <p
                className={cn(
                  "flex flex-wrap items-center justify-center gap-x-1.5 text-center text-sm",
                  ui.typography.text.secondary,
                )}
              >
                <span>Don&apos;t have an account?</span>
                <button
                  type="button"
                  onClick={onSwitchToSignUp}
                  className={authGhostLinkClass}
                >
                  Create Account
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
