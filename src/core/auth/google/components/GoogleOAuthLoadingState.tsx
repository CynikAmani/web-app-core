"use client";

import { motion } from "framer-motion";
import { GoogleIcon } from "@/core/auth/google/components/GoogleIcon";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

const BRIDGE_PARTICLES = [0, 1, 2] as const;

const ORBIT_DASH =
  "M 50 8 A 42 42 0 1 1 49.99 8";

export function GoogleOAuthLoadingState() {
  return (
    <div
      className={cn(ui.layout.flex.colCenter, "w-full max-w-sm text-center")}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Signing you in"
    >
      <div className="relative flex size-44 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full bg-brand/10 blur-2xl"
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.92, 1.04, 0.92] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 size-full text-brand/25"
          aria-hidden
        >
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="6 10"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "50px 50px" }}
          />
        </svg>

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-2 size-[calc(100%-1rem)] text-brand/40"
          aria-hidden
        >
          <motion.path
            d={ORBIT_DASH}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0.12, opacity: 0.4 }}
            animate={{ pathLength: [0.12, 0.55, 0.12], opacity: [0.4, 0.95, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        <div className="relative flex items-center gap-5">
          <motion.div
            className="flex size-14 items-center justify-center rounded-2xl bg-background/90 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] ring-1 ring-border/70 backdrop-blur-sm dark:bg-card/95 dark:shadow-[0_8px_32px_-8px_hsl(var(--brand)/0.25)]"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <GoogleIcon className="size-7" />
          </motion.div>

          <div
            className="relative flex h-10 w-16 items-center justify-center"
            aria-hidden
          >
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-border to-transparent" />
            {BRIDGE_PARTICLES.map((index) => (
              <motion.span
                key={index}
                className="oauth-bridge-particle absolute size-1.5 rounded-full bg-brand shadow-[0_0_10px_hsl(var(--brand)/0.75)]"
                animate={{
                  x: [-28, 28],
                  opacity: [0, 1, 1, 0],
                  scale: [0.6, 1, 1, 0.6],
                }}
                transition={{
                  duration: 1.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.28,
                }}
              />
            ))}
          </div>

          <motion.div
            className="flex size-14 items-center justify-center overflow-hidden rounded-2xl bg-background/90 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] ring-1 ring-brand/20 backdrop-blur-sm dark:bg-card/95 dark:shadow-[0_8px_32px_-8px_hsl(var(--brand)/0.3)]"
            animate={{ y: [0, 2, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
          >
            <img
              src="/brand-logos/logo.png"
              alt=""
              className="h-7 w-auto max-w-11 object-contain object-center"
              width={44}
              height={28}
              decoding="async"
            />
          </motion.div>
        </div>
      </div>

      <div className={cn(ui.layout.stack.sm, "mt-10")}>
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.28em]",
            ui.typography.text.secondary,
          )}
        >
          Authentication
        </p>
        <p className="text-xl font-semibold tracking-tight text-foreground">
          Signing you in
        </p>
        <p className={cn("max-w-[28ch] text-sm leading-relaxed", ui.typography.text.muted)}>
          Just a moment while we connect your account.
        </p>
      </div>

      <div
        className="oauth-auth-pulse-bar mt-10 h-1 w-36 overflow-hidden rounded-full bg-muted/80"
        aria-hidden
      >
        <div className="oauth-auth-pulse-bar-fill h-full rounded-full bg-brand shadow-[0_0_14px_hsl(var(--brand)/0.45)]" />
      </div>
    </div>
  );
}
