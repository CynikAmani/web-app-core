"use client";

import { useState } from "react";
import {
  Ban,
  Loader2,
  MoreHorizontal,
  RotateCcw,
  Settings2,
  Trash2,
} from "lucide-react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { useRBAC } from "@/core/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AdminActionConfirmDialog } from "@/features/users/managed-user/components/AdminActionConfirmDialog";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";
import type { ManagedUserListItem } from "@/features/users/managed-user/types/managed-user.types";

type RowAction = "block" | "delete" | "restore";

interface ManagedUserActionsMenuProps {
  user: ManagedUserListItem;
  listStatus: ManagedUserListStatus;
  isPending?: boolean;
  onManage: () => void;
  onToggleBlock: () => Promise<void>;
  onSoftDelete: () => Promise<void>;
  onRestore: () => Promise<void>;
}

const CONFIRM_COPY: Record<
  RowAction,
  { title: string; description: string; label: string; variant?: "default" | "destructive" }
> = {
  block: {
    title: "Update account hold?",
    description:
      "This changes whether the user can sign in. The update applies immediately.",
    label: "Confirm",
  },
  delete: {
    title: "Soft-delete this account?",
    description:
      "The user loses access immediately. The record can be restored later from Deleted.",
    label: "Delete user",
    variant: "destructive",
  },
  restore: {
    title: "Restore this account?",
    description: "The user will be moved back into active administrative control.",
    label: "Restore user",
  },
};

export function ManagedUserActionsMenu({
  user,
  listStatus,
  isPending = false,
  onManage,
  onToggleBlock,
  onSoftDelete,
  onRestore,
}: ManagedUserActionsMenuProps) {
  const { hasPermission } = useRBAC();
  const canBlock = hasPermission(PERMISSIONS.USERS.BLOCK);
  const canDelete = hasPermission(PERMISSIONS.USERS.DELETE);
  const isDeletedTab = listStatus === ManagedUserListStatus.DELETED;

  const [confirmAction, setConfirmAction] = useState<RowAction | null>(null);

  const runConfirmedAction = async () => {
    if (!confirmAction) return;

    try {
      if (confirmAction === "block") await onToggleBlock();
      if (confirmAction === "delete") await onSoftDelete();
      if (confirmAction === "restore") await onRestore();
      setConfirmAction(null);
    } catch {
      /* surfaced by action hooks */
    }
  };

  const blockCopy = user.isBlocked
    ? {
        menu: "Reactivate account",
        title: "Reactivate this account?",
        description: "The user will regain sign-in access immediately.",
        label: "Reactivate",
      }
    : {
        menu: "Deactivate account",
        title: "Deactivate this account?",
        description:
          "Places an administrative hold on the account until you reactivate it.",
        label: "Deactivate",
        variant: "destructive" as const,
      };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            disabled={isPending}
            className={cn(
              ui.compose.glassButton("sm", "size-8 rounded-lg px-0"),
              "text-muted-foreground hover:text-foreground",
            )}
            aria-label={`Actions for ${user.fullname}`}
          >
            {isPending ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
            ) : (
              <MoreHorizontal className="size-3.5" aria-hidden />
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-52"
          onClick={(event) => event.stopPropagation()}
        >
          <DropdownMenuLabel className="truncate">{user.fullname}</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            onSelect={() => {
              onManage();
            }}
          >
            <Settings2 className="size-4" aria-hidden />
            Manage user
          </DropdownMenuItem>

          {canBlock && !isDeletedTab ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => setConfirmAction("block")}
              >
                <Ban className="size-4" aria-hidden />
                {blockCopy.menu}
              </DropdownMenuItem>
            </>
          ) : null}

          {canDelete ? (
            <>
              <DropdownMenuSeparator />
              {isDeletedTab ? (
                <DropdownMenuItem onSelect={() => setConfirmAction("restore")}>
                  <RotateCcw className="size-4" aria-hidden />
                  Restore user
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => setConfirmAction("delete")}
                >
                  <Trash2 className="size-4" aria-hidden />
                  Delete user
                </DropdownMenuItem>
              )}
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>

      <AdminActionConfirmDialog
        open={confirmAction !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmAction(null);
        }}
        title={
          confirmAction === "block"
            ? blockCopy.title
            : confirmAction
              ? CONFIRM_COPY[confirmAction].title
              : ""
        }
        description={
          confirmAction === "block"
            ? blockCopy.description
            : confirmAction
              ? CONFIRM_COPY[confirmAction].description
              : ""
        }
        confirmLabel={
          confirmAction === "block"
            ? blockCopy.label
            : confirmAction
              ? CONFIRM_COPY[confirmAction].label
              : "Confirm"
        }
        variant={
          confirmAction === "block"
            ? blockCopy.variant
            : confirmAction
              ? CONFIRM_COPY[confirmAction].variant
              : "default"
        }
        isPending={isPending}
        onConfirm={runConfirmedAction}
      />
    </>
  );
}
