"use client";

import { Loader2, Undo2 } from "lucide-react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ActionButton } from "@/shared/components/ui/action-button";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface SyncArchitectureBarProps {
  pendingChangeCount: number;
  isSyncing: boolean;
  onDiscard: () => void;
  onSave: () => void;
}

/** Floating commit bar that appears when the draft diverges from the server. */
export function SyncArchitectureBar({
  pendingChangeCount,
  isSyncing,
  onDiscard,
  onSave,
}: SyncArchitectureBarProps) {
  return (
    <div
      className={cn(
        "sticky bottom-4 z-30",
        "animate-in fade-in-0 slide-in-from-bottom-4 duration-300 ease-out",
      )}
    >
      <div
        className={ui.compose.glassBar(
          "flex flex-wrap items-center justify-between gap-3 px-4 py-3 shadow-xl",
        )}
      >
        <p className="flex items-center gap-2 text-sm">
          <span
            aria-hidden
            className="size-1.5 animate-pulse rounded-full bg-brand"
          />
          <span className="font-medium text-foreground tabular-nums">
            {pendingChangeCount}{" "}
            {pendingChangeCount === 1 ? "change" : "changes"} pending
          </span>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            — unsaved access criteria
          </span>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDiscard}
            disabled={isSyncing}
            className={ui.compose.button("ghost", "sm")}
          >
            <Undo2 className="size-3.5" aria-hidden />
            Discard
          </button>

          <ActionButton
            permission={PERMISSIONS.PERMISSIONS.MANAGE}
            variant="brand"
            size="sm"
            onClick={onSave}
            disabled={isSyncing}
            className="min-w-36"
          >
            {isSyncing ? (
              <>
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
                Synchronizing…
              </>
            ) : (
              "Save Architecture"
            )}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
