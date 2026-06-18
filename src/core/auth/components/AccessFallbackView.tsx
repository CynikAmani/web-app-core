"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Clock3, LogIn } from "lucide-react";
import {
  authGhostLinkClass,
  authSurfaceButtonClass,
} from "@/core/auth/components/auth-form.styles";
import { AccessRestrictedState } from "@/core/auth/components/AccessRestrictedState";
import {
  AUTH_PATH,
  authHref,
  HOME_PATH,
  unauthorizedReasonFromSearchParams,
} from "@/core/auth/config/auth.routes";
import {
  permissionDeniedCopy,
  SESSION_ACCESS_COPY,
  type AccessFallbackVariant,
} from "@/core/auth/config/access-fallback.copy";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

type ResolvedVariant = "sign_in_required" | "session_expired" | "permission_denied";

interface AccessFallbackViewProps {
  variant?: AccessFallbackVariant;
  /** Human-readable workspace name for permission messaging */
  feature?: string;
  /** Auth shell card vs in-app glass panel */
  layout?: "shell" | "inline";
  className?: string;
}

function resolveVariant(
  variant: AccessFallbackVariant,
  isAuthenticated: boolean,
  sessionReason: ReturnType<typeof unauthorizedReasonFromSearchParams>,
): ResolvedVariant {
  if (variant === "permission_denied") return "permission_denied";
  if (variant === "session_expired" || variant === "sign_in_required") {
    return variant;
  }

  if (isAuthenticated) return "permission_denied";
  return sessionReason ?? "sign_in_required";
}

const SESSION_VARIANT_META: Record<
  Exclude<ResolvedVariant, "permission_denied">,
  { icon: LucideIcon; iconWrapClass: string; iconClass: string }
> = {
  sign_in_required: {
    icon: LogIn,
    iconWrapClass: "bg-brand/10 ring-brand/15",
    iconClass: "text-brand",
  },
  session_expired: {
    icon: Clock3,
    iconWrapClass: "bg-amber-500/10 ring-amber-500/15 dark:bg-amber-400/10",
    iconClass: "text-amber-600 dark:text-amber-400",
  },
};

function AccessFallbackGlassShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full">
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl bg-linear-to-b from-white/70 via-white/15 to-transparent opacity-90 dark:from-brand/25 dark:via-border/15 dark:to-transparent"
        aria-hidden
      />
      <div
        className={cn(
          ui.compose.glassSurface("relative rounded-2xl"),
          ui.glass.innerFrame,
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl",
            ui.glass.specular,
          )}
          aria-hidden
        />
        <div className="relative px-6 py-8 sm:px-8 sm:py-9">{children}</div>
      </div>
    </div>
  );
}

function SessionAccessActions({
  resolved,
}: {
  resolved: Exclude<ResolvedVariant, "permission_denied">;
}) {
  return (
    <div className="mt-7 flex flex-col items-center gap-4">
      <Link
        href={AUTH_PATH}
        className={cn(
          ui.compose.button("brand", "sm"),
          "gap-1.5 shadow-md shadow-brand/15 hover:shadow-lg hover:shadow-brand/20",
          "dark:shadow-brand/10 dark:hover:shadow-brand/20",
        )}
      >
        <LogIn className="size-3.5" aria-hidden />
        {resolved === "session_expired" ? "Sign in again" : "Sign in"}
      </Link>

      <p className={cn("text-sm", ui.typography.text.secondary)}>
        Don&apos;t have an account?{" "}
        <Link href={authHref("signup")} className={authGhostLinkClass}>
          Create one
        </Link>
      </p>

      <Link
        href={HOME_PATH}
        className={cn(
          authSurfaceButtonClass,
          "h-8 gap-1.5 px-3 text-xs text-muted-foreground",
        )}
      >
        Return to home
      </Link>
    </div>
  );
}

function SessionAccessState({
  resolved,
  className,
}: {
  resolved: Exclude<ResolvedVariant, "permission_denied">;
  className?: string;
}) {
  const copy = SESSION_ACCESS_COPY[resolved];
  const meta = SESSION_VARIANT_META[resolved];
  const Icon = meta.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      className={cn("text-center", ui.layout.stack.md, className)}
    >
      <div className="flex justify-center">
        <div
          className={cn(
            ui.compose.glassSurface("flex size-14 items-center justify-center rounded-2xl ring-1"),
            meta.iconWrapClass,
          )}
        >
          <Icon className={cn("size-6", meta.iconClass)} aria-hidden />
        </div>
      </div>

      <div className={cn(ui.layout.stack.sm, "mx-auto max-w-[34ch]")}>
        <p
          className={cn(
            "text-[0.6875rem] font-semibold uppercase tracking-[0.28em]",
            ui.typography.text.secondary,
          )}
        >
          {copy.eyebrow}
        </p>
        <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {copy.title}
        </h1>
        <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
          {copy.description}
        </p>
      </div>

      <SessionAccessActions resolved={resolved} />
    </motion.div>
  );
}

export function AccessFallbackView({
  variant = "auto",
  feature,
  layout = "shell",
  className,
}: AccessFallbackViewProps) {
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuthSession();
  const sessionReason = unauthorizedReasonFromSearchParams(searchParams);

  const resolved = resolveVariant(variant, isAuthenticated, sessionReason);

  if (resolved === "permission_denied") {
    return (
      <AccessRestrictedState
        copy={permissionDeniedCopy(feature)}
        layout={layout}
        className={className}
      />
    );
  }

  const body = (
    <SessionAccessState resolved={resolved} className={className} />
  );

  if (layout === "inline") {
    return (
      <div
        className={cn(
          ui.compose.glassSurface("relative mx-auto w-full max-w-md rounded-2xl p-6 sm:p-8"),
          ui.glass.innerFrame,
          className,
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl",
            ui.glass.specular,
          )}
          aria-hidden
        />
        <div className="relative">{body}</div>
      </div>
    );
  }

  return <AccessFallbackGlassShell>{body}</AccessFallbackGlassShell>;
}
