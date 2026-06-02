"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: "current-password" | "new-password";
  className?: string;
}

export function PasswordInput({
  id,
  value,
  onChange,
  disabled,
  required,
  autoComplete = "current-password",
  className,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        className={cn(ui.compose.input(), "pr-10")}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
      />
      <button
        type="button"
        onClick={() => setVisible((show) => !show)}
        className={cn(
          ui.compose.button("ghost", "sm"),
          "absolute right-1 top-1/2 size-8 -translate-y-1/2 p-0 text-muted-foreground hover:text-foreground",
        )}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        disabled={disabled}
      >
        {visible ? (
          <EyeOff className="size-4" aria-hidden />
        ) : (
          <Eye className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
}
