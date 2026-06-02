"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { usePasswordValidation } from "../hooks/usePasswordValidation";

interface PasswordStrengthBarProps {
  password: string;
  className?: string;
}

export function PasswordStrengthBar({
  password,
  className,
}: PasswordStrengthBarProps) {
  const { rules, score, barColor } = usePasswordValidation(password);
  const showFeedback = password.length > 0;

  if (!showFeedback) return null;

  return (
    <div className={cn("space-y-3", className)} aria-live="polite">
      <ul className="space-y-1.5" role="list">
        {rules.map((rule) => (
          <li
            key={rule.id}
            className={cn(
              "flex items-center gap-2 text-xs transition-colors duration-200",
              rule.satisfied ? "text-emerald-600" : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                rule.satisfied
                  ? "bg-emerald-500/15 text-emerald-600"
                  : "bg-muted text-muted-foreground",
              )}
              aria-hidden
            >
              {rule.satisfied ? (
                <Check className="size-2.5" strokeWidth={3} />
              ) : (
                <X className="size-2.5" strokeWidth={3} />
              )}
            </span>
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-1">
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Password strength"
        >
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300 ease-out",
              barColor,
            )}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
}
