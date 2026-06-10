"use client";

import { useState } from "react";
import { RotateCw, ShieldOff } from "lucide-react";
import { toast } from "sonner";
import { useRBAC } from "@/core/auth";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { ui } from "@/shared/config/uiClasses";
import { useMasterPermissions } from "@/features/role-management/hooks/useMasterPermissions";
import { useRolePermissionsDraft } from "@/features/role-management/hooks/useRolePermissionsDraft";
import { PermissionMatrix } from "@/features/role-management/components/PermissionMatrix";
import { RoleWorkspaceHeader } from "@/features/role-management/components/RoleWorkspaceHeader";
import { SyncArchitectureBar } from "@/features/role-management/components/SyncArchitectureBar";
import { WorkspaceSkeleton } from "@/features/role-management/components/WorkspaceSkeleton";
import type {
  RoleSummary,
  UpdateRoleDto,
} from "@/features/role-management/types";

interface RoleWorkspaceProps {
  role: RoleSummary;
  /** Returns the raw PATCH promise for `toast.promise` piping. */
  onUpdateRole: (dto: UpdateRoleDto) => Promise<RoleSummary>;
}

/** Detail pane — orchestrates the selected role's permission architecture. */
export function RoleWorkspace({ role, onUpdateRole }: RoleWorkspaceProps) {
  const { hasPermission } = useRBAC();
  const catalog = useMasterPermissions();
  const draft = useRolePermissionsDraft(role.roleId);
  const [isSyncing, setIsSyncing] = useState(false);

  const canManage = hasPermission(PERMISSIONS.PERMISSIONS.MANAGE);

  const handleSaveArchitecture = () => {
    if (isSyncing || !draft.isDirty) return;

    setIsSyncing(true);
    const sync = draft.syncDraft();

    toast.promise(sync, {
      loading: "Synchronizing workspace access criteria...",
      success: {
        message: "Access architecture synchronized.",
        description: `${role.name} now reflects the updated permission matrix.`,
      },
      error: (error: unknown) =>
        error instanceof Error
          ? error.message
          : "Synchronization failed. Your draft is preserved.",
    });

    sync
      .catch(() => {
        // Failure surfaced via toast.promise — draft state stays intact.
      })
      .finally(() => setIsSyncing(false));
  };

  if (catalog.isLoading || draft.isLoading) {
    return <WorkspaceSkeleton />;
  }

  const loadError = catalog.error ?? draft.error;
  if (loadError) {
    return (
      <div
        className={ui.compose.card(
          "lg",
          "flex min-h-[20rem] flex-col items-center justify-center gap-3 border-dashed text-center",
        )}
      >
        <ShieldOff className="size-8 text-destructive/70" aria-hidden />
        <p className="max-w-sm text-sm text-muted-foreground">{loadError}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={ui.compose.button("outline", "sm")}
        >
          <RotateCw className="size-3.5" aria-hidden />
          Reload workspace
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="shrink-0">
        <RoleWorkspaceHeader
          role={role}
          grantedCount={draft.draftIds.size}
          totalCount={catalog.permissions.length}
          onUpdateRole={onUpdateRole}
        />
      </div>

      <div className="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
        <PermissionMatrix
          groups={catalog.groups}
          draftIds={draft.draftIds}
          canManage={canManage}
          onTogglePermission={draft.togglePermission}
          onSetModule={draft.setPermissions}
        />
      </div>

      {draft.isDirty ? (
        <div className="shrink-0">
          <SyncArchitectureBar
            pendingChangeCount={draft.pendingChangeCount}
            isSyncing={isSyncing}
            onDiscard={draft.discardDraft}
            onSave={handleSaveArchitecture}
          />
        </div>
      ) : null}
    </div>
  );
}
