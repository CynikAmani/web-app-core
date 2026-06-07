function normalize(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * Pure RBAC check helpers. Pass roles/permissions from {@link useAuthUser}
 * — this service does not read the auth store.
 */
export class RBACService {
  static hasRole(role: string, userRoles: readonly string[]): boolean {
    const target = normalize(role);
    if (!target) return false;
    return userRoles.some((entry) => normalize(entry) === target);
  }

  static hasPermission(
    permission: string,
    userPermissions: readonly string[],
  ): boolean {
    const target = normalize(permission);
    if (!target) return false;
    return userPermissions.some((entry) => normalize(entry) === target);
  }

  static hasAnyRole(
    roles: readonly string[],
    userRoles: readonly string[],
  ): boolean {
    return roles.some((role) => RBACService.hasRole(role, userRoles));
  }

  static hasAnyPermission(
    permissions: readonly string[],
    userPermissions: readonly string[],
  ): boolean {
    return permissions.some((permission) =>
      RBACService.hasPermission(permission, userPermissions),
    );
  }
}
