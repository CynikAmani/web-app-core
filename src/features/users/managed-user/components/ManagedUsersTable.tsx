"use client";

import { Loader2, RotateCw, UsersRound } from "lucide-react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { ManagedUserTableRow } from "@/features/users/managed-user/components/ManagedUserTableRow";
import { ManagedUsersPagination } from "@/features/users/managed-user/components/ManagedUsersPagination";
import { ManagedUsersTableSkeleton } from "@/features/users/managed-user/components/ManagedUsersTableSkeleton";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";
import type { ManagedUserListItem } from "@/features/users/managed-user/types/managed-user.types";

interface ManagedUsersTableProps {
  users: ManagedUserListItem[];
  listStatus: ManagedUserListStatus;
  page: number;
  hasNextPage: boolean;
  isLoading: boolean;
  isTableBusy: boolean;
  error: string | null;
  selectedUserId: string | null;
  pendingUserId: string | null;
  onManageUser: (userId: string) => void;
  onToggleBlock: (userId: string, isBlocked: boolean) => Promise<boolean | void>;
  onSoftDelete: (userId: string) => Promise<void>;
  onRestore: (userId: string) => Promise<void>;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onRetry: () => void;
}

export function ManagedUsersTable({
  users,
  listStatus,
  page,
  hasNextPage,
  isLoading,
  isTableBusy,
  error,
  selectedUserId,
  pendingUserId,
  onManageUser,
  onToggleBlock,
  onSoftDelete,
  onRestore,
  onPreviousPage,
  onNextPage,
  onRetry,
}: ManagedUsersTableProps) {
  if (isLoading && users.length === 0) {
    return <ManagedUsersTableSkeleton />;
  }

  if (error && users.length === 0) {
    return (
      <div
        className={cn(
          ui.compose.card("lg", "flex flex-col items-center gap-3 border-dashed text-center"),
          "bg-white dark:bg-zinc-950",
        )}
      >
        <UsersRound className="size-8 text-destructive/70" aria-hidden />
        <p className="text-sm text-muted-foreground">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className={ui.compose.button("outline", "sm")}
        >
          <RotateCw className="size-3.5" aria-hidden />
          Retry
        </button>
      </div>
    );
  }

  if (!isTableBusy && users.length === 0) {
    return (
      <div
        className={cn(
          ui.compose.card("lg", "flex flex-col items-center gap-2 border-dashed text-center"),
          "bg-white dark:bg-zinc-950",
        )}
      >
        <UsersRound className="size-8 text-muted-foreground/50" aria-hidden />
        <p className="text-sm font-medium text-foreground">No users found</p>
        <p className="text-xs text-muted-foreground">
          Adjust your filters or provision a new user account.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        ui.compose.card("md", "relative overflow-hidden p-0"),
        "border-border/70 bg-white dark:bg-zinc-950",
      )}
    >
      {isTableBusy ? (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-background/45 backdrop-blur-[1px] dark:bg-zinc-950/55"
          aria-busy="true"
          aria-label="Updating user list"
        >
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      ) : null}

      <div className="overflow-x-auto md:overflow-visible">
        <div className="min-w-[720px] md:min-w-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border/70 hover:bg-transparent">
                <TableHead className="pl-4 text-xs uppercase tracking-wide text-muted-foreground">
                  User
                </TableHead>
                <TableHead className="hidden text-xs uppercase tracking-wide text-muted-foreground md:table-cell">
                  Phone
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wide text-muted-foreground">
                  Roles
                </TableHead>
                <TableHead className="hidden text-xs uppercase tracking-wide text-muted-foreground lg:table-cell">
                  Status
                </TableHead>
                <TableHead className="w-12 pr-4" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {users.map((user) => (
                <ManagedUserTableRow
                  key={user.userId}
                  user={user}
                  listStatus={listStatus}
                  isSelected={selectedUserId === user.userId}
                  isActionPending={pendingUserId === user.userId}
                  onManage={onManageUser}
                  onToggleBlock={onToggleBlock}
                  onSoftDelete={onSoftDelete}
                  onRestore={onRestore}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <ManagedUsersPagination
        page={page}
        hasNextPage={hasNextPage}
        isLoading={isTableBusy}
        onPrevious={onPreviousPage}
        onNext={onNextPage}
      />
    </div>
  );
}
