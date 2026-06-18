"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { ApiError } from "@/core/http";
import { managedUserService } from "@/features/users/managed-user/services/managed-user.service";
import type {
  CreateManagedUserDto,
  ManagedUserDetail,
  ManagedUserListItem,
  UpdateManagedUserDto,
} from "@/features/users/managed-user/types/managed-user.types";

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

export function useManagedUserActions() {
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  const createUser = useCallback(
    async (dto: CreateManagedUserDto): Promise<ManagedUserListItem> => {
      setIsCreating(true);
      try {
        const created = await managedUserService.createUser(dto);
        toast.success("User created successfully.", {
          description: `${created.fullname} has been added to the workspace.`,
        });
        return created;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to create user."));
        throw error;
      } finally {
        setIsCreating(false);
      }
    },
    [],
  );

  const updateUser = useCallback(
    async (
      userId: string,
      dto: UpdateManagedUserDto,
    ): Promise<ManagedUserDetail | null> => {
      setIsUpdating(true);
      try {
        const updated = await managedUserService.updateUser(userId, dto);
        toast.success("User profile updated.");
        return updated;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to update user."));
        return null;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const uploadAvatar = useCallback(
    async (userId: string, file: File): Promise<ManagedUserDetail | null> => {
      setIsUploadingAvatar(true);
      try {
        const updated = await managedUserService.uploadAvatar(userId, file);
        toast.success("Avatar updated successfully.");
        return updated;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to upload avatar."));
        return null;
      } finally {
        setIsUploadingAvatar(false);
      }
    },
    [],
  );

  const toggleBlock = useCallback(
    async (
      userId: string,
      isBlocked: boolean,
    ): Promise<ManagedUserDetail | null> => {
      setPendingAction(`block-${userId}`);
      try {
        const updated = await managedUserService.toggleBlock(userId, isBlocked);
        toast.success(
          updated.isBlocked
            ? "Administrative hold applied."
            : "Account hold lifted.",
          {
            description: updated.isBlocked
              ? "This user can no longer access the platform."
              : "This user can sign in again.",
          },
        );
        return updated;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to update block state."));
        return null;
      } finally {
        setPendingAction(null);
      }
    },
    [],
  );

  const softDeleteUser = useCallback(
    async (userId: string): Promise<boolean> => {
      setPendingAction(`delete-${userId}`);
      try {
        const response = await managedUserService.softDeleteUser(userId);
        toast.success(response.message || "User account soft-deleted.");
        return true;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to delete user."));
        return false;
      } finally {
        setPendingAction(null);
      }
    },
    [],
  );

  const restoreUser = useCallback(
    async (userId: string): Promise<ManagedUserDetail | null> => {
      setPendingAction(`restore-${userId}`);
      try {
        const restored = await managedUserService.restoreUser(userId);
        toast.success("User account restored.", {
          description: `${restored.fullname} is active again.`,
        });
        return restored;
      } catch (error) {
        toast.error(toErrorMessage(error, "Failed to restore user."));
        return null;
      } finally {
        setPendingAction(null);
      }
    },
    [],
  );

  const regenerateRecoveryLink = useCallback(async (userId: string): Promise<boolean> => {
    setPendingAction(`recovery-${userId}`);
    try {
      const response = await managedUserService.regenerateRecoveryLink(userId);
      toast.success(response.message || "Recovery link regenerated.", {
        description: "A fresh password recovery link has been issued.",
      });
      return true;
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to regenerate recovery link."));
      return false;
    } finally {
      setPendingAction(null);
    }
  }, []);

  const terminateSessions = useCallback(async (userId: string): Promise<boolean> => {
    setPendingAction(`sessions-${userId}`);
    try {
      const response = await managedUserService.terminateSessions(userId);
      toast.success(response.message || "Active sessions terminated.", {
        description: "All remote tokens for this user have been purged.",
      });
      return true;
    } catch (error) {
      toast.error(toErrorMessage(error, "Failed to terminate sessions."));
      return false;
    } finally {
      setPendingAction(null);
    }
  }, []);

  const isActionPending = useCallback(
    (actionKey: string) => pendingAction === actionKey,
    [pendingAction],
  );

  return {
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
    isActionPending,
  };
}
