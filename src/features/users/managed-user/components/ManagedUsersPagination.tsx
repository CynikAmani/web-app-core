"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface ManagedUsersPaginationProps {
  page: number;
  hasNextPage: boolean;
  isLoading?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function ManagedUsersPagination({
  page,
  hasNextPage,
  isLoading = false,
  onPrevious,
  onNext,
}: ManagedUsersPaginationProps) {
  return (
    <div
      className={cn(
        ui.layout.flex.between,
        "border-t border-border/70 px-4 py-3",
        "bg-muted/20 dark:bg-zinc-950/60",
      )}
    >
      <span className="text-xs tabular-nums text-muted-foreground">
        Page {page}
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isLoading || page <= 1}
          className={ui.compose.button("outline", "sm", "gap-1")}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-3.5" aria-hidden />
          Prev
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={isLoading || !hasNextPage}
          className={ui.compose.button("outline", "sm", "gap-1")}
          aria-label="Next page"
        >
          Next
          <ChevronRight className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
