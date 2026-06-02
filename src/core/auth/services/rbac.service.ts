import { useAuthStore } from "@/core/auth/store/auth.store";

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function readRoles(): readonly string[] {
  return useAuthStore.getState().user?.roles ?? [];
}

function readPermissions(): readonly string[] {
  return useAuthStore.getState().user?.permissions ?? [];
}

/**
 * Imperative RBAC checks against the current auth store snapshot.
 * Use {@link useRBAC} in React components for reactive updates.
 */
export class RBACService {
  static getRoles(): readonly string[] {
    return readRoles();
  }

  static getPermissions(): readonly string[] {
    return readPermissions();
  }

  static hasRole(role: string): boolean {
    const target = normalize(role);
    if (!target) return false;
    return readRoles().some((entry) => normalize(entry) === target);
  }

  static hasPermission(permission: string): boolean {
    const target = normalize(permission);
    if (!target) return false;
    return readPermissions().some((entry) => normalize(entry) === target);
  }

  static hasAnyRole(roles: readonly string[]): boolean {
    return roles.some((role) => RBACService.hasRole(role));
  }

  static hasAnyPermission(permissions: readonly string[]): boolean {
    return permissions.some((permission) =>
      RBACService.hasPermission(permission),
    );
  }
}
