"use client";

import { useEffect } from "react";
import { PERMISSIONS } from "@/core/auth/permissions/permissions.config";
import { useRBAC } from "@/core/auth/hooks/useRBAC";
import { useNotificationsStore } from "@/features/notifications/store/notifications.store";

export function NotificationsBootstrap() {
  const { hasPermission } = useRBAC();
  const fetchUnseen = useNotificationsStore((state) => state.fetchUnseen);

  useEffect(() => {
    if (!hasPermission(PERMISSIONS.NOTIFICATIONS.READ)) return;
    void fetchUnseen();
  }, [fetchUnseen, hasPermission]);

  return null;
}
