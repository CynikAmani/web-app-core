"use client";

import { useEffect, useMemo, useState } from "react";
import { roleManagementService } from "@/features/role-management/services/role-management.service";
import { groupPermissionsByModule } from "@/features/role-management/utils/permission-grouping.util";
import type { PermissionSummary } from "@/features/role-management/types";

/** Master catalog is immutable per session — cache it module-wide. */
let cache: PermissionSummary[] | null = null;
let inflight: Promise<PermissionSummary[]> | null = null;

async function fetchMasterPermissions(): Promise<PermissionSummary[]> {
  if (cache) return cache;
  if (inflight) return inflight;

  inflight = roleManagementService
    .getMasterPermissions()
    .then((permissions) => {
      cache = permissions;
      inflight = null;
      return permissions;
    })
    .catch((error) => {
      inflight = null;
      throw error;
    });

  return inflight;
}

/**
 * Loads the system-wide master permission catalog and exposes it
 * pre-clustered into module groups for matrix rendering.
 */
export function useMasterPermissions() {
  const [permissions, setPermissions] = useState<PermissionSummary[]>(
    cache ?? [],
  );
  const [isLoading, setIsLoading] = useState(!cache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetchMasterPermissions()
      .then((data) => {
        if (!active) return;
        setPermissions(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load the permission catalog.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const groups = useMemo(
    () => groupPermissionsByModule(permissions),
    [permissions],
  );

  return { permissions, groups, isLoading, error };
}
