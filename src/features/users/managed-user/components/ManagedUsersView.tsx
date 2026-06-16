"use client";

import { useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { PermissionGuard, UnauthorizedView } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ActionButton } from "@/shared/components/ui/action-button";
import { ui } from "@/shared/config/uiClasses";
import { useRoles } from "@/features/role-management/hooks/useRoles";
import { CreateManagedUserDrawer } from "@/features/users/managed-user/components/CreateManagedUserDrawer";
import { ManagedUserDetailSheet } from "@/features/users/managed-user/components/ManagedUserDetailSheet";
import { ManagedUsersSearchInput } from "@/features/users/managed-user/components/ManagedUsersSearchInput";
import { ManagedUsersTable } from "@/features/users/managed-user/components/ManagedUsersTable";
import { RoleFilterSelector } from "@/features/users/managed-user/components/RoleFilterSelector";
import { StatusFilterTabs } from "@/features/users/managed-user/components/StatusFilterTabs";
import { useManagedUserActions } from "@/features/users/managed-user/hooks/useManagedUserActions";
import { useManagedUserDetail } from "@/features/users/managed-user/hooks/useManagedUserDetail";
import { useManagedUsersQuery } from "@/features/users/managed-user/hooks/useManagedUsersQuery";
import { ManagedUserListStatus } from "@/features/users/managed-user/types/managed-user.types";

export function ManagedUsersView() {
  const { roles, isLoading: rolesLoading } = useRoles();
  const {
    query,
    users,
    pagination,
    isLoading,
    isSearchPending,
    isTableBusy,
    error,
    statusCounts,
    setStatus,
    setSearch,
    toggleRoleFilter,
    clearRoleFilters,
    goToPage,
    refetch,
    patchListItem,
    removeListItem,
  } = useManagedUsersQuery();

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [pendingRowUserId, setPendingRowUserId] = useState<string | null>(null);

  const {
    detail,
    isLoading: detailLoading,
    error: detailError,
    avatarRevision,
    setDetailState,
    bumpAvatarRevision,
    refetch: refetchDetail,
  } = useManagedUserDetail(selectedUserId);

  const {
    isCreating,
    isUpdating,
    isUploadingAvatar,
    pendingAction,
    createUser,
    updateUser,
    uploadAvatar,
    toggleBlock,
    softDeleteUser,
    restoreUser,
    regenerateRecoveryLink,
    terminateSessions,
  } = useManagedUserActions();

  const openDetail = useCallback((userId: string) => {
    setSelectedUserId(userId);
    setDetailOpen(true);
  }, []);

  const closeDetail = useCallback(() => {
    setDetailOpen(false);
    setSelectedUserId(null);
  }, []);

  const handleToggleBlock = useCallback(
    async (userId: string): Promise<boolean> => {
      setPendingRowUserId(userId);
      try {
        const updated = await toggleBlock(userId);
        if (!updated) return false;

        patchListItem(userId, {
          isBlocked: updated.isBlocked,
        });
        if (selectedUserId === userId) {
          setDetailState(updated);
        }
        if (
          (query.status === ManagedUserListStatus.ACTIVE && updated.isBlocked) ||
          (query.status === ManagedUserListStatus.BLOCKED && !updated.isBlocked)
        ) {
          removeListItem(userId);
        }
        void refetch();
        return true;
      } finally {
        setPendingRowUserId(null);
      }
    },
    [
      patchListItem,
      query.status,
      refetch,
      removeListItem,
      selectedUserId,
      setDetailState,
      toggleBlock,
    ],
  );

  const handleSoftDelete = useCallback(
    async (userId: string): Promise<boolean> => {
      setPendingRowUserId(userId);
      try {
        const deleted = await softDeleteUser(userId);
        if (!deleted) return false;

        removeListItem(userId);
        if (selectedUserId === userId) closeDetail();
        void refetch();
        return true;
      } finally {
        setPendingRowUserId(null);
      }
    },
    [closeDetail, refetch, removeListItem, selectedUserId, softDeleteUser],
  );

  const handleRestore = useCallback(
    async (userId: string): Promise<boolean> => {
      setPendingRowUserId(userId);
      try {
        const restored = await restoreUser(userId);
        if (!restored) return false;

        if (selectedUserId === userId) setDetailState(restored);
        removeListItem(userId);
        void refetch();
        return true;
      } finally {
        setPendingRowUserId(null);
      }
    },
    [refetch, removeListItem, restoreUser, selectedUserId, setDetailState],
  );

  const handleUpdate = useCallback(
    async (userId: string, dto: Parameters<typeof updateUser>[1]) => {
      const updated = await updateUser(userId, dto);
      if (!updated) return null;

      setDetailState(updated);
      patchListItem(userId, {
        fullname: updated.fullname,
        email: updated.email,
        phone: updated.phone,
        roles: updated.roleAssignments.map((role) => ({
          roleId: role.roleId,
          key: role.key,
          name: role.name,
        })),
      });
      void refetch();
      return updated;
    },
    [patchListItem, refetch, setDetailState, updateUser],
  );

  const handleUploadAvatar = useCallback(
    async (userId: string, file: File) => {
      const updated = await uploadAvatar(userId, file);
      if (!updated) return null;

      setDetailState(updated);
      bumpAvatarRevision();
      patchListItem(userId, { avatarUrl: updated.avatarUrl });
      return updated;
    },
    [bumpAvatarRevision, patchListItem, setDetailState, uploadAvatar],
  );

  return (
    <PermissionGuard
      permission={PERMISSIONS.USERS.READ}
      fallback={
        <div className={`${ui.layout.flex.center} min-h-[60vh]`}>
          <UnauthorizedView />
        </div>
      }
    >
      <div className="flex flex-col gap-5 px-4 py-4 sm:p-0">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              User Management
            </h1>
            <p className="text-xs text-muted-foreground">
              Create, review, and manage user accounts across lifecycle states.
            </p>
          </div>

          <ActionButton
            permission={PERMISSIONS.USERS.CREATE}
            variant="brand"
            size="md"
            onClick={() => setCreateOpen(true)}
            className="self-start lg:self-auto"
          >
            <Plus className="size-4" aria-hidden />
            Create user
          </ActionButton>
        </header>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <StatusFilterTabs
            value={query.status}
            counts={statusCounts}
            onChange={setStatus}
          />

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-xl">
            <ManagedUsersSearchInput
              value={query.search}
              isPending={isSearchPending}
              onChange={setSearch}
            />
            <RoleFilterSelector
              roles={roles}
              selectedRoleIds={query.roleIds}
              onToggleRole={toggleRoleFilter}
              onClear={clearRoleFilters}
              isLoading={rolesLoading}
            />
          </div>
        </div>

        <ManagedUsersTable
          users={users}
          listStatus={query.status}
          page={pagination.page}
          hasNextPage={pagination.hasNextPage}
          isLoading={isLoading}
          isTableBusy={isTableBusy}
          error={error}
          selectedUserId={selectedUserId}
          pendingUserId={pendingRowUserId}
          onManageUser={openDetail}
          onToggleBlock={async (userId) => {
            await handleToggleBlock(userId);
          }}
          onSoftDelete={async (userId) => {
            await handleSoftDelete(userId);
          }}
          onRestore={async (userId) => {
            await handleRestore(userId);
          }}
          onPreviousPage={() => goToPage(pagination.page - 1)}
          onNextPage={() => goToPage(pagination.page + 1)}
          onRetry={() => void refetch()}
        />

        <ManagedUserDetailSheet
          open={detailOpen}
          userId={selectedUserId}
          detail={detail}
          isLoading={detailLoading}
          error={detailError}
          avatarRevision={avatarRevision}
          isUpdating={isUpdating}
          isUploadingAvatar={isUploadingAvatar}
          pendingAction={pendingAction}
          roles={roles}
          onOpenChange={(open) => {
            if (!open) closeDetail();
            else setDetailOpen(true);
          }}
          onRetry={() => void refetchDetail()}
          onUpdate={handleUpdate}
          onUploadAvatar={handleUploadAvatar}
          onRegenerateRecovery={regenerateRecoveryLink}
          onTerminateSessions={terminateSessions}
          onToggleBlock={handleToggleBlock}
          onSoftDelete={handleSoftDelete}
          onRestore={handleRestore}
        />

        <CreateManagedUserDrawer
          open={createOpen}
          roles={roles}
          isCreating={isCreating}
          onOpenChange={setCreateOpen}
          onCreate={createUser}
          onCreated={() => void refetch()}
        />
      </div>
    </PermissionGuard>
  );
}
