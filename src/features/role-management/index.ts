// View orchestrator (route entry point)
export { RoleManagementView } from "./components/RoleManagementView";

// Hooks
export { useRoles } from "./hooks/useRoles";
export { useMasterPermissions } from "./hooks/useMasterPermissions";
export { useRolePermissionsDraft } from "./hooks/useRolePermissionsDraft";

// Services
export {
  roleManagementService,
  RoleManagementService,
} from "./services/role-management.service";

// Types
export type {
  RoleSummary,
  PermissionSummary,
  CreateRoleDto,
  UpdateRoleDto,
  SyncRolePermissionsDto,
  PermissionModuleGroup,
} from "./types";
