"use client";

import { useMemo } from "react";

export interface PasswordRule {
  id: string;
  label: string;
  satisfied: boolean;
}

const MIN_LENGTH = 8;

export type PasswordStrengthTier = "weak" | "medium" | "strong";

export interface PasswordValidationResult {
  rules: PasswordRule[];
  score: number;
  tier: PasswordStrengthTier;
  isValid: boolean;
  barColor: string;
}

function hasUppercase(value: string): boolean {
  return /[A-Z]/.test(value);
}

function hasNumber(value: string): boolean {
  return /\d/.test(value);
}

function hasSpecialChar(value: string): boolean {
  return /[^A-Za-z0-9]/.test(value);
}

function hasMinLength(value: string): boolean {
  return value.length >= MIN_LENGTH;
}

export function getPasswordStrengthTier(score: number): PasswordStrengthTier {
  if (score <= 30) return "weak";
  if (score <= 65) return "medium";
  return "strong";
}

export function getPasswordBarColor(tier: PasswordStrengthTier): string {
  switch (tier) {
    case "weak":
      return "bg-red-600";
    case "medium":
      return "bg-amber-500";
    case "strong":
      return "bg-emerald-500";
  }
}

export function usePasswordValidation(password: string): PasswordValidationResult {
  return useMemo(() => {
    const rules: PasswordRule[] = [
      {
        id: "uppercase",
        label: "At least 1 Uppercase Letter",
        satisfied: hasUppercase(password),
      },
      {
        id: "number",
        label: "At least 1 Number",
        satisfied: hasNumber(password),
      },
      {
        id: "special",
        label: "At least 1 Special Character",
        satisfied: hasSpecialChar(password),
      },
      {
        id: "length",
        label: `Minimum Length (${MIN_LENGTH}+ characters)`,
        satisfied: hasMinLength(password),
      },
    ];

    const satisfiedCount = rules.filter((rule) => rule.satisfied).length;
    const score = satisfiedCount * 25;
    const tier = getPasswordStrengthTier(score);
    const isValid = rules.every((rule) => rule.satisfied);

    return {
      rules,
      score,
      tier,
      isValid,
      barColor: getPasswordBarColor(tier),
    };
  }, [password]);
}
