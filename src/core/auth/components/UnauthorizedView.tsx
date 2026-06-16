"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home, LogIn, ShieldAlert, UserPlus } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  AUTH_PATH,
  authHref,
  unauthorizedReasonFromSearchParams,
  type UnauthorizedReason,
} from "@/core/auth/config/auth.routes";

const UNAUTHORIZED_COPY: Record<
  UnauthorizedReason,
  { title: string; description: string }
> = {
  session_expired: {
    title: "Your session has ended",
    description:
      "For your security, we signed you out after your session expired. Sign in again to pick up where you left off.",
  },
  sign_in_required: {
    title: "Sign in to continue",
    description:
      "This area is reserved for signed-in users. You may have opened a protected page without an active session, or your sign-in has expired.",
  },
};

const DEFAULT_COPY = {
  title: "Sign in required",
  description:
    "You tried to reach a protected part of the platform without an active session. Sign in to continue, or return home if you arrived here by mistake.",
};

export function UnauthorizedView() {
  const searchParams = useSearchParams();
  const reason = unauthorizedReasonFromSearchParams(searchParams);
  const copy = reason ? UNAUTHORIZED_COPY[reason] : DEFAULT_COPY;

  return (
    <div
      className={cn(
        ui.compose.card("md"),
        "w-full max-w-md text-center",
        ui.layout.stack.md,
      )}
    >
      <div className="flex justify-center">
        <div className="rounded-full bg-amber-500/10 p-4 dark:bg-amber-400/10">
          <ShieldAlert
            className="size-14 text-amber-600 dark:text-amber-400"
            aria-hidden
          />
        </div>
      </div>

      <div className={ui.layout.stack.md}>
        <h1 className={ui.typography.heading.lg}>{copy.title}</h1>
        <p className={cn("leading-relaxed", ui.typography.text.secondary)}>
          {copy.description}
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <Link
          href={AUTH_PATH}
          className={cn(ui.compose.button("brand", "md"), "w-full gap-2")}
        >
          <LogIn className="size-4" aria-hidden />
          Sign in
        </Link>

        <Link
          href={authHref("signup")}
          className={cn(ui.compose.button("outline", "md"), "w-full gap-2")}
        >
          <UserPlus className="size-4" aria-hidden />
          Create account
        </Link>

        <Link
          href="/"
          className={cn(ui.compose.button("ghost", "md"), "w-full gap-2")}
        >
          <Home className="size-4" aria-hidden />
          Go to home
        </Link>
      </div>
    </div>
  );
}
