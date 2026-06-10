"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";
import { cn } from "@/shared/utils/cn";

const URGENT_THRESHOLD_SECONDS = 60;

/* Explicit values — Framer Motion animates concrete colors, not CSS vars. */
const CALM_COLOR = "#71717a"; // zinc-500, legible in both themes
const URGENT_COLOR = "#ef4444"; // red-500

interface ResetCountdownProps {
  /** Epoch ms when the PIN expires. */
  expiresAt: number;
  onExpire: () => void;
  className?: string;
}

function remainingSeconds(expiresAt: number): number {
  return Math.max(0, Math.ceil((expiresAt - Date.now()) / 1_000));
}

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ResetCountdown({
  expiresAt,
  onExpire,
  className,
}: ResetCountdownProps) {
  const [remaining, setRemaining] = useState(() => remainingSeconds(expiresAt));
  const expiredRef = useRef(false);

  useEffect(() => {
    expiredRef.current = false;
    setRemaining(remainingSeconds(expiresAt));

    const interval = window.setInterval(() => {
      const next = remainingSeconds(expiresAt);
      setRemaining(next);

      if (next <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        window.clearInterval(interval);
        onExpire();
      }
    }, 1_000);

    return () => window.clearInterval(interval);
  }, [expiresAt, onExpire]);

  const isExpired = remaining <= 0;
  const isUrgent = remaining > 0 && remaining < URGENT_THRESHOLD_SECONDS;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm",
        className,
      )}
    >
      <Timer
        className={cn(
          "size-3.5 transition-colors duration-500",
          isUrgent || isExpired ? "text-red-500" : "text-muted-foreground",
        )}
        aria-hidden
      />
      <motion.span
        initial={false}
        animate={
          isUrgent
            ? { color: URGENT_COLOR, scale: [1, 1.06, 1] }
            : { color: isExpired ? URGENT_COLOR : CALM_COLOR, scale: 1 }
        }
        transition={
          isUrgent
            ? {
                color: { duration: 0.6, ease: "easeOut" },
                scale: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
              }
            : { duration: 0.4, ease: "easeOut" }
        }
        className="font-mono font-semibold tabular-nums"
        role="timer"
        aria-live={isUrgent ? "assertive" : "off"}
        aria-label={
          isExpired
            ? "Verification code expired"
            : `Code expires in ${formatClock(remaining)}`
        }
      >
        {isExpired ? "Expired" : formatClock(remaining)}
      </motion.span>
    </span>
  );
}
