"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/utils/cn";
import { PASSWORD_RESET_PIN_LENGTH } from "@/core/auth/types/password-reset.types";

interface OtpInputProps {
  value: string;
  onChange: (code: string) => void;
  disabled?: boolean;
  hasError?: boolean;
  /** Bump to replay the error shake (e.g. on each failed verification). */
  errorNonce?: number;
  length?: number;
  "aria-label"?: string;
}

const SHAKE_KEYFRAMES = { x: [0, -8, 8, -5, 5, -2, 0] };

export function OtpInput({
  value,
  onChange,
  disabled,
  hasError,
  errorNonce = 0,
  length = PASSWORD_RESET_PIN_LENGTH,
  "aria-label": ariaLabel = "Verification code",
}: OtpInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const focusBox = (index: number) => {
    const clamped = Math.max(0, Math.min(index, length - 1));
    const input = inputRefs.current[clamped];
    input?.focus();
    input?.select();
  };

  // Autofocus the first empty box on mount.
  useEffect(() => {
    if (!disabled) {
      focusBox(value.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (index: number, raw: string) => {
    const digits = raw.replace(/\D/g, "");

    if (!digits) {
      onChange(value.slice(0, index) + value.slice(index + 1));
      return;
    }

    const next = (value.slice(0, index) + digits + value.slice(index + 1)).slice(
      0,
      length,
    );
    onChange(next);
    focusBox(index + digits.length);
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    switch (event.key) {
      case "Backspace": {
        event.preventDefault();
        if (value[index]) {
          onChange(value.slice(0, index) + value.slice(index + 1));
        } else if (index > 0) {
          onChange(value.slice(0, index - 1) + value.slice(index));
          focusBox(index - 1);
        }
        break;
      }
      case "ArrowLeft":
        event.preventDefault();
        focusBox(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusBox(index + 1);
        break;
      default:
        break;
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!digits) return;

    onChange(digits);
    focusBox(digits.length);
  };

  return (
    <motion.div
      key={errorNonce}
      initial={false}
      animate={hasError ? SHAKE_KEYFRAMES : { x: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className="flex items-center justify-between gap-2 sm:gap-2.5"
      role="group"
      aria-label={ariaLabel}
    >
      {Array.from({ length }, (_, index) => {
        const char = value[index] ?? "";
        const isFilled = char !== "";

        return (
          <input
            key={index}
            ref={(node) => {
              inputRefs.current[index] = node;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={length}
            value={char}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            disabled={disabled}
            aria-label={`Digit ${index + 1} of ${length}`}
            className={cn(
              "h-13 w-full min-w-0 rounded-xl border text-center text-xl font-semibold tabular-nums text-foreground caret-brand",
              "bg-background/60 shadow-inner shadow-black/3 dark:bg-background dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]",
              "transition-all duration-200 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "disabled:pointer-events-none disabled:opacity-50",
              hasError
                ? "border-destructive/60 focus-visible:ring-destructive/50"
                : isFilled
                  ? "border-brand/45 shadow-[0_0_0_1px_hsl(var(--brand)/0.12),0_2px_12px_-4px_hsl(var(--brand)/0.25)]"
                  : "border-input",
            )}
          />
        );
      })}
    </motion.div>
  );
}
