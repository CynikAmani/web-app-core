"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { roleManagementService } from "@/features/role-management/services/role-management.service";

function areSetsEqual(a: ReadonlySet<number>, b: ReadonlySet<number>): boolean {
  if (a.size !== b.size) return false;
  for (const value of a) {
    if (!b.has(value)) return false;
  }
  return true;
}

/**
 * Holds the editable permission selection for one role.
 * Tracks the persisted server state (`activeIds`) against the local
 * working copy (`draftIds`) so dirty-state and atomic PUT syncs stay exact.
 */
export function useRolePermissionsDraft(roleId: number | null) {
  const [activeIds, setActiveIds] = useState<ReadonlySet<number>>(new Set());
  const [draftIds, setDraftIds] = useState<ReadonlySet<number>>(new Set());
  const [isLoading, setIsLoading] = useState(roleId !== null);
  const [error, setError] = useState<string | null>(null);

  // Reset synchronously during render when the target role changes
  // (avoids a stale-draft flash and setState-in-effect pitfalls).
  const [trackedRoleId, setTrackedRoleId] = useState(roleId);
  if (trackedRoleId !== roleId) {
    setTrackedRoleId(roleId);
    setActiveIds(new Set());
    setDraftIds(new Set());
    setError(null);
    setIsLoading(roleId !== null);
  }

  useEffect(() => {
    if (roleId === null) return;

    let active = true;

    roleManagementService
      .getRolePermissionIds(roleId)
      .then((ids) => {
        if (!active) return;
        const snapshot = new Set(ids);
        setActiveIds(snapshot);
        setDraftIds(new Set(snapshot));
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load this role's access configuration.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [roleId]);

  const togglePermission = useCallback((permissionId: number) => {
    setDraftIds((current) => {
      const next = new Set(current);
      if (next.has(permissionId)) {
        next.delete(permissionId);
      } else {
        next.add(permissionId);
      }
      return next;
    });
  }, []);

  /** Fast-toggle an entire module group on or off. */
  const setPermissions = useCallback(
    (permissionIds: number[], enabled: boolean) => {
      setDraftIds((current) => {
        const next = new Set(current);
        for (const id of permissionIds) {
          if (enabled) {
            next.add(id);
          } else {
            next.delete(id);
          }
        }
        return next;
      });
    },
    [],
  );

  const discardDraft = useCallback(() => {
    setDraftIds(new Set(activeIds));
  }, [activeIds]);

  /** Atomic PUT sync — returns the raw promise for `toast.promise()` piping. */
  const syncDraft = useCallback(async (): Promise<void> => {
    if (roleId === null) return;
    const permissionIds = [...draftIds].sort((a, b) => a - b);
    // Backend echoes the persisted flat ID array — treat it as truth.
    const syncedIds = await roleManagementService.syncRolePermissions(roleId, {
      permissionIds,
    });
    setActiveIds(new Set(syncedIds));
    setDraftIds(new Set(syncedIds));
  }, [roleId, draftIds]);

  const isDirty = useMemo(
    () => !areSetsEqual(activeIds, draftIds),
    [activeIds, draftIds],
  );

  const pendingChangeCount = useMemo(() => {
    let count = 0;
    for (const id of draftIds) if (!activeIds.has(id)) count += 1;
    for (const id of activeIds) if (!draftIds.has(id)) count += 1;
    return count;
  }, [activeIds, draftIds]);

  return {
    draftIds,
    isLoading,
    error,
    isDirty,
    pendingChangeCount,
    togglePermission,
    setPermissions,
    discardDraft,
    syncDraft,
  };
}
