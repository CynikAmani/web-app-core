"use client";

import { useState } from "react";
import {
  Ban,
  ChevronDown,
  KeyRound,
  Loader2,
  LogOut,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { useRBAC } from "@/core/auth";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AdminActionConfirmDialog } from "@/features/users/managed-user/components/AdminActionConfirmDialog";
import {
  getUserStatusLabel,
  resolveUserLifecycleState,
} from "@/features/users/managed-user/utils/user-status.util";
import type { ManagedUserDetail } from "@/features/users/managed-user/types/managed-user.types";

type OperationKey =
  | "recovery"
  | "sessions"
  | "deactivate"
  | "delete"
  | "restore";

function getOperationPendingKey(key: OperationKey, userId: string): string {
  if (key === "deactivate") return `block-${userId}`;
  return `${key}-${userId}`;
}

interface OperationDef {
  key: OperationKey;
  title: string;
  description: string;
  confirmTitle: string;
  confirmDescription: string;
  confirmLabel: string;
  variant?: "default" | "destructive";
  icon: React.ComponentType<{ className?: string }>;
}

interface ManagedUserOperationsPanelProps {
  userId: string;
  detail: ManagedUserDetail;
  pendingAction: string | null;
  onRegenerateRecovery: (userId: string) => Promise<boolean>;
  onTerminateSessions: (userId: string) => Promise<boolean>;
  onToggleBlock: (userId: string, isBlocked: boolean) => Promise<boolean>;
  onSoftDelete: (userId: string) => Promise<boolean>;
  onRestore: (userId: string) => Promise<boolean>;
}

function OperationRow({
  operation,
  isPending,
  onRun,
}: {
  operation: OperationDef;
  isPending: boolean;
  onRun: () => void;
}) {
  const Icon = operation.icon;

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 p-4",
        "bg-background/50 dark:bg-white/2",
      )}
    >
      <div className="flex gap-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            ui.surface.inset,
          )}
        >
          <Icon className="size-4 text-muted-foreground" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">{operation.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {operation.description}
          </p>
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          disabled={isPending}
          onClick={onRun}
          className={ui.compose.button(
            operation.variant === "destructive" ? "destructiveOutline" : "outline",
            "sm",
          )}
        >
          {isPending ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
              Processing…
            </>
          ) : (
            operation.confirmLabel
          )}
        </button>
      </div>
    </div>
  );
}

export function ManagedUserOperationsPanel({
  userId,
  detail,
  pendingAction,
  onRegenerateRecovery,
  onTerminateSessions,
  onToggleBlock,
  onSoftDelete,
  onRestore,
}: ManagedUserOperationsPanelProps) {
  const { hasPermission } = useRBAC();
  const [expanded, setExpanded] = useState(false);
  const [pendingKey, setPendingKey] = useState<OperationKey | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const lifecycle = resolveUserLifecycleState({
    deletedAt: detail.deletedAt,
    isBlocked: detail.isBlocked,
  });

  const canBlock = hasPermission(PERMISSIONS.USERS.BLOCK);
  const canDelete = hasPermission(PERMISSIONS.USERS.DELETE);

  const operations: OperationDef[] = [];

  if (lifecycle !== "deleted") {
    operations.push({
      key: "recovery",
      title: "Generate recovery link",
      description:
        "Issues a fresh password recovery link. Previous links are invalidated.",
      confirmTitle: "Generate recovery link?",
      confirmDescription:
        "A new recovery link will be issued through your configured delivery channel.",
      confirmLabel: "Generate link",
      icon: KeyRound,
    });

    operations.push({
      key: "sessions",
      title: "Kill active sessions",
      description:
        "Revokes all active tokens and signs the user out on every device.",
      confirmTitle: "Terminate all sessions?",
      confirmDescription:
        "The user must authenticate again before accessing the platform.",
      confirmLabel: "Kill sessions",
      variant: "destructive",
      icon: LogOut,
    });
  }

  if (canBlock && lifecycle === "active") {
    operations.push({
      key: "deactivate",
      title: "Deactivate account",
      description:
        "Suspends some operational features like loan and savings services until the account is reactivated by an admin.",
      confirmTitle: "Deactivate this account?",
      confirmDescription:
        "Access will be suspended immediately. You can reactivate later.",
      confirmLabel: "Deactivate",
      variant: "destructive",
      icon: Ban,
    });
  }

  if (canBlock && lifecycle === "deactivated") {
    operations.push({
      key: "deactivate",
      title: "Reactivate account",
      description: "Restores sign-in access for this user.",
      confirmTitle: "Reactivate this account?",
      confirmDescription: "The user will be able to sign in again immediately.",
      confirmLabel: "Reactivate",
      icon: Ban,
    });
  }

  if (canDelete && lifecycle !== "deleted") {
    operations.push({
      key: "delete",
      title: "Delete user",
      description:
        "Soft-deletes the account while retaining audit history for compliance.",
      confirmTitle: "Delete this user?",
      confirmDescription:
        "The account moves to Deleted and can be restored from there.",
      confirmLabel: "Delete user",
      variant: "destructive",
      icon: Trash2,
    });
  }

  if (canDelete && lifecycle === "deleted") {
    operations.push({
      key: "restore",
      title: "Restore user",
      description: "Recovers a soft-deleted account back to active control.",
      confirmTitle: "Restore this user?",
      confirmDescription: `${detail.fullname} will return to the active lifecycle.`,
      confirmLabel: "Restore user",
      icon: RotateCcw,
    });
  }

  const activeOperation = operations.find((op) => op.key === pendingKey) ?? null;

  const runOperation = async (key: OperationKey) => {
    let succeeded = false;

    try {
      switch (key) {
        case "recovery":
          succeeded = await onRegenerateRecovery(userId);
          break;
        case "sessions":
          succeeded = await onTerminateSessions(userId);
          break;
        case "deactivate":
          succeeded = await onToggleBlock(userId, !detail.isBlocked);
          break;
        case "delete":
          succeeded = await onSoftDelete(userId);
          break;
        case "restore":
          succeeded = await onRestore(userId);
          break;
      }
    } catch {
      return;
    }

    if (!succeeded) return;

    setConfirmOpen(false);
    setPendingKey(null);
    setExpanded(false);
  };

  if (operations.length === 0) return null;

  return (
    <>
      <section className="shrink-0 border-t border-border/60 bg-muted/15 dark:bg-white/[0.02]">
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
          aria-expanded={expanded}
        >
          <span>
            <span className="block text-sm font-medium text-foreground">
              Account operations
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              {getUserStatusLabel(lifecycle)} · {operations.length} available
            </span>
          </span>
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
              expanded && "rotate-180",
            )}
            aria-hidden
          />
        </button>

        {expanded ? (
          <div className="flex flex-col gap-3 border-t border-border/40 px-6 pt-4 pb-6">
            {operations.map((operation) => (
              <OperationRow
                key={`${operation.key}-${operation.title}`}
                operation={operation}
                isPending={
                  pendingAction === getOperationPendingKey(operation.key, userId)
                }
                onRun={() => {
                  setPendingKey(operation.key);
                  setConfirmOpen(true);
                }}
              />
            ))}
          </div>
        ) : null}
      </section>

      {activeOperation ? (
        <AdminActionConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title={activeOperation.confirmTitle}
          description={activeOperation.confirmDescription}
          confirmLabel={activeOperation.confirmLabel}
          variant={activeOperation.variant}
          isPending={
            pendingKey !== null &&
            pendingAction === getOperationPendingKey(pendingKey, userId)
          }
          onConfirm={() => {
            if (pendingKey) void runOperation(pendingKey);
          }}
        />
      ) : null}
    </>
  );
}
