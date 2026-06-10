"use client";

import { PermissionModuleCard } from "@/features/role-management/components/PermissionModuleCard";
import type { PermissionModuleGroup } from "@/features/role-management/types";

interface PermissionMatrixProps {
  groups: PermissionModuleGroup[];
  draftIds: ReadonlySet<number>;
  canManage: boolean;
  onTogglePermission: (permissionId: number) => void;
  onSetModule: (permissionIds: number[], enabled: boolean) => void;
}

/** Module-clustered permission grid — the heart of the workspace. */
export function PermissionMatrix({
  groups,
  draftIds,
  canManage,
  onTogglePermission,
  onSetModule,
}: PermissionMatrixProps) {
  return (
    <div className="flex flex-col gap-4 pb-1">
      {groups.map((group) => (
        <PermissionModuleCard
          key={group.module}
          group={group}
          draftIds={draftIds}
          canManage={canManage}
          onTogglePermission={onTogglePermission}
          onSetModule={onSetModule}
        />
      ))}
    </div>
  );
}
