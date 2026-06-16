"use client";

import { Check, X } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  getPasswordBarColor,
  usePasswordValidation,
  type PasswordValidationResult,
} from "@/core/auth/hooks/usePasswordValidation";

interface PasswordStrengthPanelProps {
  password?: string;
  validation?: PasswordValidationResult;
  className?: string;
}

export function PasswordStrengthPanel({
  password = "",
  validation,
  className,
}: PasswordStrengthPanelProps) {
  const derived = usePasswordValidation(password);
  const resolved = validation ?? derived;

  if (password.length === 0 && !validation) return null;

  return (
    <div
      className={cn(ui.layout.stack.sm, "rounded-lg bg-muted/40 p-3 dark:bg-white/[0.03]", className)}
      aria-live="polite"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Password strength</span>
        <span className="font-medium capitalize text-foreground">
          {resolved.tier}
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            getPasswordBarColor(resolved.tier),
          )}
          style={{ width: `${resolved.score}%` }}
        />
      </div>
      <ul className="grid gap-1 sm:grid-cols-2" role="list">
        {resolved.rules.map((rule) => (
          <li
            key={rule.id}
            className={cn(
              "flex items-center gap-1.5 text-xs transition-colors duration-200",
              rule.satisfied
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-muted-foreground",
            )}
          >
            {rule.satisfied ? (
              <Check className="size-3 shrink-0" aria-hidden />
            ) : (
              <X className="size-3 shrink-0 opacity-50" aria-hidden />
            )}
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
