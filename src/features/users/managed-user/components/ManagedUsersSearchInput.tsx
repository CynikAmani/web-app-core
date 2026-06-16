"use client";

import { useEffect, useRef } from "react";
import { Loader2, Search, X } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface ManagedUsersSearchInputProps {
  value: string;
  isPending?: boolean;
  onChange: (value: string) => void;
}

export function ManagedUsersSearchInput({
  value,
  isPending = false,
  onChange,
}: ManagedUsersSearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        onChange("");
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onChange]);

  return (
    <div className="relative min-w-0 flex-1">
      {isPending ? (
        <Loader2
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 animate-spin text-muted-foreground/70"
        />
      ) : (
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground/60"
        />
      )}
      <Input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name, username, or email…"
        aria-label="Search managed users"
        aria-busy={isPending}
        className={cn(
          ui.compose.glassSurface("h-9 pl-9 pr-9 text-sm"),
          "border-border/60 bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
        )}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className={cn(
            "absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1",
            "text-muted-foreground/60 transition-colors hover:text-foreground",
          )}
        >
          <X className="size-3.5" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
