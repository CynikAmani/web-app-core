"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface PasswordMatchHintProps {
  password: string;
  confirmPassword: string;
  className?: string;
}

export function PasswordMatchHint({
  password,
  confirmPassword,
  className,
}: PasswordMatchHintProps) {
  if (confirmPassword.length === 0) return null;

  const isMatch = password === confirmPassword;

  return (
    <p
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium transition-colors duration-200",
        isMatch ? "text-emerald-600 dark:text-emerald-400" : "text-destructive",
        className,
      )}
      aria-live="polite"
    >
      {isMatch ? (
        <Check className="size-3.5 shrink-0" strokeWidth={3} aria-hidden />
      ) : (
        <X className="size-3.5 shrink-0" strokeWidth={3} aria-hidden />
      )}
      {isMatch ? "Passwords match" : "Passwords do not match"}
    </p>
  );
}
