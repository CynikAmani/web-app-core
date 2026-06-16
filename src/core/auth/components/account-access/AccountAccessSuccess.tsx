"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AccountAccessSuccessProps {
  title: string;
  description: string;
}

export function AccountAccessSuccess({
  title,
  description,
}: AccountAccessSuccessProps) {
  return (
    <div className="flex flex-col items-center gap-5 py-6 text-center">
      <div className="relative">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 -m-4 rounded-full bg-emerald-500/15 blur-xl"
          aria-hidden
        />
        <motion.svg
          viewBox="0 0 52 52"
          className="relative size-16 text-emerald-500"
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          role="img"
          aria-label={title}
        >
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
          <motion.path
            d="M15 27.5 L23 35 L38 19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 0.35, ease: "easeOut" }}
          />
        </motion.svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        className="space-y-1.5"
      >
        <p className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </p>
        <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
          {description}
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className={cn(
          "flex items-center gap-2 text-xs",
          ui.typography.text.muted,
        )}
        role="status"
      >
        <Loader2 className="size-3.5 animate-spin" aria-hidden />
        Redirecting you to sign in...
      </motion.p>
    </div>
  );
}
