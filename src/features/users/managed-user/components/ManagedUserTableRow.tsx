"use client";

import { AvatarImage } from "@/features/users/components/avatar-image";
import { getInitialsFromName } from "@/features/users/utils/avatar-file.util";
import { getRoleChipClass } from "@/features/users/managed-user/utils/role-chip.util";
import {
  getUserStatusBadgeClass,
  getUserStatusLabel,
  resolveUserLifecycleState,
} from "@/features/users/managed-user/utils/user-status.util";
import { ManagedUserActionsMenu } from "@/features/users/managed-user/components/ManagedUserActionsMenu";
import {
  TableCell,
  TableRow,
} from "@/shared/components/ui/table";
import { cn } from "@/shared/utils/cn";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";
import type { ManagedUserListItem } from "@/features/users/managed-user/types/managed-user.types";

interface ManagedUserTableRowProps {
  user: ManagedUserListItem;
  listStatus: ManagedUserListStatus;
  isSelected?: boolean;
  isActionPending?: boolean;
  onManage: (userId: string) => void;
  onToggleBlock: (userId: string, isBlocked: boolean) => Promise<boolean | void>;
  onSoftDelete: (userId: string) => Promise<void>;
  onRestore: (userId: string) => Promise<void>;
}

export function ManagedUserTableRow({
  user,
  listStatus,
  isSelected = false,
  isActionPending = false,
  onManage,
  onToggleBlock,
  onSoftDelete,
  onRestore,
}: ManagedUserTableRowProps) {
  const initials = getInitialsFromName(user.fullname);
  const lifecycle = resolveUserLifecycleState({
    deletedAt: user.deletedAt,
    isBlocked: user.isBlocked,
    listStatus,
  });

  return (
    <TableRow
      data-state={isSelected ? "selected" : undefined}
      className={cn(
        "cursor-pointer border-border/60",
        "hover:bg-muted/40 dark:hover:bg-white/[0.03]",
      )}
      onClick={() => onManage(user.userId)}
    >
      <TableCell className="min-w-[14rem] py-3 pl-4 whitespace-normal">
        <div className="flex items-center gap-3">
          <div className="size-9 shrink-0 overflow-hidden rounded-full ring-1 ring-border/70">
            <AvatarImage
              imageUrl={user.avatarUrl}
              alt={`${user.fullname} avatar`}
              fallbackInitials={initials}
              className="size-full text-sm"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
              {user.fullname}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.userId}
              {user.email ? ` · ${user.email}` : ""}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="hidden min-w-[10rem] whitespace-normal md:table-cell">
        <span className="text-sm text-muted-foreground">
          {user.phone ?? "—"}
        </span>
      </TableCell>

      <TableCell className="min-w-[12rem] whitespace-normal">
        <div className="flex flex-wrap gap-1">
          {user.roles.length === 0 ? (
            <span className={getRoleChipClass()}>No roles</span>
          ) : (
            user.roles.map((role) => (
              <span
                key={role.roleId}
                className={getRoleChipClass("max-w-[9rem]")}
                title={role.name}
              >
                {role.name}
              </span>
            ))
          )}
        </div>
      </TableCell>

      <TableCell className="hidden min-w-[7rem] lg:table-cell">
        <span className={getUserStatusBadgeClass(lifecycle)}>
          {getUserStatusLabel(lifecycle)}
        </span>
      </TableCell>

      <TableCell className="w-12 pr-4 text-right">
        <ManagedUserActionsMenu
          user={user}
          listStatus={listStatus}
          isPending={isActionPending}
          onManage={() => onManage(user.userId)}
          onToggleBlock={async () => {
            await onToggleBlock(user.userId, !user.isBlocked);
          }}
          onSoftDelete={() => onSoftDelete(user.userId)}
          onRestore={() => onRestore(user.userId)}
        />
      </TableCell>
    </TableRow>
  );
}
