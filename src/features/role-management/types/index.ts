/**
 * Role & Permission Management — domain contracts.
 * Mirrors the backend `RolesController` / `RolePermissionsController`
 * response shapes exactly (`roleId` / `permissionId` identifiers).
 */

/* -------------------------------------------------------------------------- */
/* API resource shapes                                                        */
/* -------------------------------------------------------------------------- */

export interface RoleSummary {
  roleId: number;
  /** Stable machine identifier — UPPERCASE_SNAKE_CASE (e.g. OPERATIONS_MANAGER) */
  key: string;
  name: string;
  description: string | null;
}

export interface PermissionSummary {
  permissionId: number;
  /** Canonical permission string, `subject:action` (e.g. `role:create`) */
  name: string;
  description: string | null;
}

/* -------------------------------------------------------------------------- */
/* DTOs                                                                       */
/* -------------------------------------------------------------------------- */

export interface CreateRoleDto {
  key: string;
  name: string;
  description?: string;
}

export interface UpdateRoleDto {
  name?: string;
  description?: string;
}

export interface SyncRolePermissionsDto {
  permissionIds: number[];
}

/* -------------------------------------------------------------------------- */
/* UI view models                                                             */
/* -------------------------------------------------------------------------- */

/** Master permissions clustered by module category for matrix rendering. */
export interface PermissionModuleGroup {
  /** Raw module key derived from the permission subject (e.g. `loan-application`) */
  module: string;
  /** Display label (e.g. `LOAN APPLICATION`) */
  label: string;
  permissions: PermissionSummary[];
}
