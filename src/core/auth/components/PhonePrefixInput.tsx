"use client";

import { PHONE_PREFIX } from "@/core/auth/utils/phone.util";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

const MAX_LOCAL_DIGITS = 9;

interface PhonePrefixInputProps {
  id: string;
  value: string;
  onChange: (localDigits: string) => void;
  disabled?: boolean;
  required?: boolean;
}

export function PhonePrefixInput({
  id,
  value,
  onChange,
  disabled,
  required,
}: PhonePrefixInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, MAX_LOCAL_DIGITS);
    onChange(digits);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && value.length === 0) {
      e.preventDefault();
    }
  };

  return (
    <div
      className={cn(
        "flex overflow-hidden rounded-md border border-border bg-input",
        "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
      )}
    >
      <span
        className="flex shrink-0 items-center border-r border-border bg-muted/60 px-3 text-sm font-medium text-foreground select-none"
        aria-hidden
      >
        {PHONE_PREFIX}
      </span>
      <input
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        className={cn(
          ui.compose.input(),
          "rounded-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0",
        )}
        placeholder="9XX XXX XXX"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        required={required}
        aria-label="Phone number without country code"
      />
    </div>
  );
}
