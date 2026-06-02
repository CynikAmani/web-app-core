import type { ReactNode } from "react";
import { StickyNote } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AuthCardWrapperProps {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export function AuthCardWrapper({
  title,
  description,
  children,
  className,
}: AuthCardWrapperProps) {
  return (
    <div
      className={cn(
        "w-full max-w-md animate-in fade-in slide-in-from-bottom-2 duration-300",
        className,
      )}
    >
      <div className={cn(ui.compose.card("lg"), "shadow-lg backdrop-blur-sm")}>
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-brand/10">
            <StickyNote className="size-6 text-brand" aria-hidden />
          </div>
          <h1 className={ui.typography.heading.md}>{title}</h1>
          <p className={cn("mt-1 text-sm", ui.typography.text.secondary)}>
            {description}
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
