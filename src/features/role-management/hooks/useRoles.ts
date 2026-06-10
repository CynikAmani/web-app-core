"use client";

import { useCallback, useEffect, useState } from "react";
import { roleManagementService } from "@/features/role-management/services/role-management.service";
import type {
  CreateRoleDto,
  RoleSummary,
  UpdateRoleDto,
} from "@/features/role-management/types";

/**
 * Reactive registry of system roles.
 * Mutations return promises untouched so callers can pipe them
 * straight into `toast.promise()`.
 */
export function useRoles() {
  const [roles, setRoles] = useState<RoleSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      setRoles(await roleManagementService.getRoles());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load system roles. Please retry.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const createRole = useCallback(
    async (dto: CreateRoleDto): Promise<RoleSummary> => {
      const created = await roleManagementService.createRole(dto);
      setRoles((current) => [created, ...current]);
      return created;
    },
    [],
  );

  const updateRole = useCallback(
    async (roleId: number, dto: UpdateRoleDto): Promise<RoleSummary> => {
      const updated = await roleManagementService.updateRole(roleId, dto);
      setRoles((current) =>
        current.map((role) =>
          role.roleId === roleId ? { ...role, ...updated } : role,
        ),
      );
      return updated;
    },
    [],
  );

  return {
    roles,
    isLoading,
    error,
    refetch: load,
    createRole,
    updateRole,
  };
}
