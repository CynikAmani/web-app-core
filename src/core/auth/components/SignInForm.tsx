"use client";

import { Label } from "@/shared/components/ui/label";
import { ui } from "@/shared/config/uiClasses";
import { PasswordInput } from "@/core/auth/components/PasswordInput";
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
    <form onSubmit={onSubmit} className="space-y-4">
      {error && (
        <div
          className={`rounded-md border border-destructive bg-destructive/10 p-3 text-sm ${ui.typography.text.destructive}`}
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="identity">Email or username</Label>
        <input
          id="identity"
          type="text"
          autoComplete="username"
          placeholder="username or email"
          className={ui.compose.input()}
          value={identity}
          onChange={(e) => setIdentity(e.target.value)}
          required
          disabled={isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          required
          disabled={isPending}
        />
      </div>

      <button
        type="submit"
        className={`${ui.compose.button("brand", "md")} w-full`}
        disabled={isPending}
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>

      <p
        className={`mt-4 text-center text-sm ${ui.typography.text.secondary}`}
      >
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className={`font-medium ${ui.typography.text.brand} hover:underline`}
        >
          Sign up
        </button>
      </p>
    </form>
  );
}
