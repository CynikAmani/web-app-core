"use client";

import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import { Users } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import type { Gender } from "@/features/lookups/types";

type GenderIconProps = {
  className?: string;
};

function IconFemale({ className }: GenderIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="9" r="5" />
      <path d="M12 14v7" />
      <path d="M9 18h6" />
    </svg>
  );
}

function IconMale({ className }: GenderIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="10" cy="14" r="5" />
      <path d="M15 9l5-5" />
      <path d="M15 4h5v5" />
    </svg>
  );
}

function getGenderIcon(label: string): ComponentType<GenderIconProps> | LucideIcon {
  const normalized = label.toLowerCase();

  if (normalized.includes("female") || normalized.includes("woman")) {
    return IconFemale;
  }

  if (normalized.includes("male") || normalized.includes("man")) {
    return IconMale;
  }

  return Users;
}

interface GenderSelectorProps {
  genders: Gender[];
  value: string;
  onChange: (genderId: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
  name?: string;
  idPrefix?: string;
}

function GenderSelectorSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-2 sm:grid-cols-3"
      aria-busy="true"
      aria-label="Loading gender options"
    >
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className={cn(
            "flex h-10 animate-pulse overflow-hidden rounded-lg",
            ui.surface.inset,
          )}
        >
          <div className="w-10 shrink-0 bg-muted/70" />
          <div className="flex flex-1 items-center px-2.5">
            <div
              className="h-2 w-full rounded-full bg-muted/70"
              style={{ maxWidth: `${48 + index * 10}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function GenderSelector({
  genders,
  value,
  onChange,
  disabled = false,
  isLoading = false,
  name = "genderId",
  idPrefix = "gender",
}: GenderSelectorProps) {
  if (isLoading) {
    return <GenderSelectorSkeleton />;
  }

  if (genders.length === 0) {
    return (
      <p className={cn("text-sm", ui.typography.text.secondary)}>
        No gender options available.
      </p>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-2",
        genders.length === 1 && "grid-cols-1",
        genders.length === 2 && "grid-cols-2",
        genders.length >= 3 && "grid-cols-2 sm:grid-cols-3",
        disabled && "pointer-events-none opacity-60",
      )}
      role="radiogroup"
      aria-label="Gender"
    >
      {genders.map((gender, index) => {
        const genderId = String(gender.genderId);
        const isSelected = value === genderId;
        const inputId = `${idPrefix}-${gender.genderId}`;
        const Icon = getGenderIcon(gender.gender);

        return (
          <label
            key={gender.genderId}
            htmlFor={inputId}
            className={cn(
              "group relative min-w-0 cursor-pointer select-none",
              disabled && "cursor-not-allowed",
            )}
          >
            <input
              id={inputId}
              type="radio"
              name={name}
              value={genderId}
              checked={isSelected}
              onChange={() => onChange(genderId)}
              required={index === 0}
              disabled={disabled}
              className="peer sr-only"
            />

            <span
              className={cn(
                "relative flex h-10 w-full min-w-0 overflow-hidden rounded-lg border",
                ui.interactive.transition,
                "peer-focus-visible:outline-none",
                ui.interactive.focus,
                isSelected
                  ? cn(ui.glass.fill, ui.glass.innerFrame, "border-white/50 dark:border-white/10")
                  : cn(
                      ui.surface.inset,
                      "hover:bg-muted/50 dark:hover:bg-muted/25",
                    ),
              )}
            >
              {isSelected && (
                <span
                  className={cn("pointer-events-none absolute inset-0", ui.glass.specular)}
                  aria-hidden
                />
              )}

              <span
                className={cn(
                  "relative flex h-full w-10 shrink-0 items-center justify-center border-r",
                  ui.interactive.transition,
                  isSelected
                    ? "border-foreground/10 bg-foreground/8 text-foreground"
                    : "border-border/50 bg-muted/40 text-muted-foreground group-hover:text-foreground/80",
                )}
                aria-hidden
              >
                <Icon className="size-3.5" />
              </span>

              <span
                className={cn(
                  "relative flex min-w-0 flex-1 items-center px-2.5 text-sm font-medium",
                  ui.interactive.transition,
                  isSelected ? ui.typography.text.primary : ui.typography.text.secondary,
                )}
              >
                <span className="truncate">{gender.gender}</span>
              </span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
