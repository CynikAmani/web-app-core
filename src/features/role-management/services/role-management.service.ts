import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import type {
  CreateRoleDto,
  PermissionSummary,
  RoleSummary,
  SyncRolePermissionsDto,
  UpdateRoleDto,
} from "@/features/role-management/types";

const ROLES_PATH = "/roles";
const MASTER_PERMISSIONS_PATH = "/roles/permissions/master";

/**
 * Pure HTTP gateway for the `/roles` resource.
 * No UI state, no caching — single responsibility: typed API access.
 */
export class RoleManagementService {
  async getRoles(): Promise<RoleSummary[]> {
    try {
      const { data } = await api.get<RoleSummary[]>(ROLES_PATH);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async createRole(dto: CreateRoleDto): Promise<RoleSummary> {
    try {
      const { data } = await api.post<RoleSummary>(ROLES_PATH, dto);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async updateRole(roleId: number, dto: UpdateRoleDto): Promise<RoleSummary> {
    try {
      const { data } = await api.patch<RoleSummary>(
        `${ROLES_PATH}/${roleId}`,
        dto,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async getMasterPermissions(): Promise<PermissionSummary[]> {
    try {
      const { data } = await api.get<PermissionSummary[]>(
        MASTER_PERMISSIONS_PATH,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async getRolePermissionIds(roleId: number): Promise<number[]> {
    try {
      const { data } = await api.get<number[]>(
        `${ROLES_PATH}/${roleId}/permissions`,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  /** Atomic replace — backend echoes back the synced flat ID array. */
  async syncRolePermissions(
    roleId: number,
    dto: SyncRolePermissionsDto,
  ): Promise<number[]> {
    try {
      const { data } = await api.put<number[]>(
        `${ROLES_PATH}/${roleId}/permissions`,
        dto,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const roleManagementService = new RoleManagementService();
