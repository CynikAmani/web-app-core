"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, LayoutDashboard, ShieldAlert } from "lucide-react";
import type { AccessFallbackCopy } from "@/core/auth/config/access-fallback.copy";
import { OAUTH_DASHBOARD_PATH } from "@/core/auth/google/config/google-oauth.config";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AccessRestrictedStateProps {
  copy: AccessFallbackCopy;
  layout?: "shell" | "inline";
  className?: string;
}

function AccessRestrictedVisual() {
  return (
    <div className="relative mx-auto flex size-28 items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-full bg-amber-500/8 blur-2xl dark:bg-amber-400/10"
        animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.94, 1.03, 0.94] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full text-border/80 dark:text-white/10"
        aria-hidden
      >
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="5 9"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>

      <motion.div
        className={cn(
          ui.compose.glassSurface("flex size-16 items-center justify-center rounded-2xl"),
          ui.glass.innerFrame,
          "shadow-[0_12px_40px_-16px_rgba(0,0,0,0.18)] dark:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.55)]",
        )}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl",
            ui.glass.specular,
          )}
          aria-hidden
        />
        <ShieldAlert
          className="relative size-7 text-amber-600/90 dark:text-amber-400/90"
          strokeWidth={1.75}
          aria-hidden
        />
      </motion.div>
    </div>
  );
}

function AccessRestrictedActions() {
  const router = useRouter();

  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
      <Link
        href={OAUTH_DASHBOARD_PATH}
        className={cn(
          ui.compose.button("brand", "sm"),
          "gap-1.5 shadow-md shadow-brand/15 hover:shadow-lg hover:shadow-brand/20",
          "dark:shadow-brand/10 dark:hover:shadow-brand/20",
        )}
      >
        <LayoutDashboard className="size-3.5" aria-hidden />
        Return to dashboard
      </Link>

      <button
        type="button"
        onClick={() => router.back()}
        className={cn(ui.compose.glassButton("sm"), "gap-1.5 text-muted-foreground")}
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        Go back
      </button>
    </div>
  );
}

export function AccessRestrictedState({
  copy,
  layout = "shell",
  className,
}: AccessRestrictedStateProps) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      className={cn("text-center", className)}
    >
      <AccessRestrictedVisual />

      <div className={cn(ui.layout.stack.sm, "mx-auto mt-7 max-w-[36ch]")}>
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

      <AccessRestrictedActions />
    </motion.div>
  );

  if (layout === "inline") {
    return (
      <div
        className={cn(
          ui.compose.glassSurface("relative mx-auto w-full max-w-md rounded-2xl p-6 sm:p-8"),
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
        <div className="relative">{content}</div>
      </div>
    );
  }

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
        <div className="relative px-6 py-8 sm:px-8 sm:py-9">{content}</div>
      </div>
    </div>
  );
}
