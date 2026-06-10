"use client";

import { useMemo, useState } from "react";
import { PermissionGuard, UnauthorizedView } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ui } from "@/shared/config/uiClasses";
import { useRoles } from "@/features/role-management/hooks/useRoles";
import { CreateRoleDrawer } from "@/features/role-management/components/CreateRoleDrawer";
import { RoleListPanel } from "@/features/role-management/components/RoleListPanel";
import { RoleWorkspace } from "@/features/role-management/components/RoleWorkspace";
import { WorkspaceEmptyState } from "@/features/role-management/components/WorkspaceEmptyState";
import type { RoleSummary } from "@/features/role-management/types";

/**
 * Role & Permission Management — top-level orchestrator.
 * Owns master-detail selection and the create-role drawer; everything
 * else is delegated to focused children.
 */
export function RoleManagementView() {
  const { roles, isLoading, error, refetch, createRole, updateRole } =
    useRoles();
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const selectedRole = useMemo<RoleSummary | null>(
    () => roles.find((role) => role.roleId === selectedRoleId) ?? null,
    [roles, selectedRoleId],
  );

  return (
    <PermissionGuard
      permission={PERMISSIONS.ROLES.READ}
      fallback={
        <div className={`${ui.layout.flex.center} min-h-[60vh]`}>
          <UnauthorizedView />
        </div>
      }
    >
      {/* lg: fixed frame = viewport − top bar (3.25rem) − main padding (3rem); panels scroll internally */}
      <div className="flex flex-col gap-4 px-4 py-4 sm:p-0 lg:h-[calc(100dvh-6.25rem)]">
        <header className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Role &amp; Permission Management
          </h1>
          <p className="hidden text-xs text-muted-foreground md:block">
            Provision roles, then sculpt their access matrix.
          </p>
        </header>

        <div className="grid min-h-0 flex-1 items-stretch gap-6 lg:grid-cols-3">
          <div className="flex min-h-0 flex-col lg:col-span-1">
            <RoleListPanel
              roles={roles}
              isLoading={isLoading}
              error={error}
              selectedRoleId={selectedRoleId}
              onSelectRole={setSelectedRoleId}
              onCreateRole={() => setIsDrawerOpen(true)}
              onRetry={() => void refetch()}
            />
          </div>

          <section
            className="flex min-h-0 flex-col lg:col-span-2"
            aria-label="Role workspace"
          >
            {selectedRole ? (
              <RoleWorkspace
                key={selectedRole.roleId}
                role={selectedRole}
                onUpdateRole={(dto) => updateRole(selectedRole.roleId, dto)}
              />
            ) : (
              <WorkspaceEmptyState />
            )}
          </section>
        </div>

        <CreateRoleDrawer
          open={isDrawerOpen}
          onOpenChange={setIsDrawerOpen}
          onCreate={createRole}
          onCreated={(role) => setSelectedRoleId(role.roleId)}
        />
      </div>
    </PermissionGuard>
  );
}
