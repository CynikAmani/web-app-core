"use client";

import type { ReactNode } from "react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface ProfileSectionPanelProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function ProfileSectionPanel({
  title,
  description,
  children,
  className,
}: ProfileSectionPanelProps) {
  return (
    <div
      className={cn(
        ui.surface.inset,
        "animate-in fade-in slide-in-from-bottom-1 p-5 duration-300 sm:p-6",
        className,
      )}
    >
      <header className={cn(ui.layout.stack.sm, "mb-6")}>
        <h2 className={ui.typography.heading.sm}>{title}</h2>
        {description ? (
          <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
            {description}
          </p>
        ) : null}
      </header>

      {children}
    </div>
  );
}
