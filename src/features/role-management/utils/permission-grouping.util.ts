import type {
  PermissionModuleGroup,
  PermissionSummary,
} from "@/features/role-management/types";

/** Extracts the module category from a `subject:action` permission string. */
function resolveModule(permission: PermissionSummary): string {
  const [subject] = permission.name.split(":");
  return (subject || "general").toLowerCase();
}

/** `loan-application` -> `LOAN APPLICATION` */
function toModuleLabel(moduleKey: string): string {
  return moduleKey.replace(/[-_]+/g, " ").toUpperCase();
}

/** `role:create` -> `Create` */
export function toActionLabel(permissionName: string): string {
  const action = permissionName.split(":")[1] ?? permissionName;
  return action
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Clusters the flat master permission list into stable, alphabetically
 * ordered module groups for matrix rendering.
 */
export function groupPermissionsByModule(
  permissions: PermissionSummary[],
): PermissionModuleGroup[] {
  const buckets = new Map<string, PermissionSummary[]>();

  for (const permission of permissions) {
    const moduleKey = resolveModule(permission);
    const bucket = buckets.get(moduleKey);
    if (bucket) {
      bucket.push(permission);
    } else {
      buckets.set(moduleKey, [permission]);
    }
  }

  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([moduleKey, modulePermissions]) => ({
      module: moduleKey,
      label: toModuleLabel(moduleKey),
      permissions: modulePermissions,
    }));
}
