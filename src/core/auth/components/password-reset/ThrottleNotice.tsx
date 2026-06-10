"use client";

import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AUTH_PATH } from "@/core/auth/config/auth.routes";
import { authSurfaceButtonClass } from "@/core/auth/components/auth-form.styles";

export function ThrottleNotice() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
      className="space-y-5"
      role="alert"
    >
      <div className="relative overflow-hidden rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-5 dark:border-amber-400/20 dark:bg-amber-400/[0.05]">
        <div
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-amber-500/10 blur-2xl"
          aria-hidden
        />
        <div className="relative flex items-start gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <ShieldAlert className="size-5" aria-hidden />
          </span>
          <div className="space-y-1.5">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              Security limit reached
            </p>
            <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
              We&apos;ve detected too many attempts on this account. To keep it
              safe, password reset is temporarily paused. Please wait a moment
              before trying again.
            </p>
          </div>
        </div>
      </div>

      <Link
        href={AUTH_PATH}
        className={cn(authSurfaceButtonClass, "w-full justify-center")}
      >
        Back to sign in
      </Link>
    </motion.div>
  );
}
