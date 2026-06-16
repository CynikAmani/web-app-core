"use client";

import { useCallback, useEffect } from "react";
import { toast } from "sonner";
import { ApiError } from "@/core/http";
import { useNotificationsStore } from "@/features/notifications/store/notifications.store";

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

export function useUnseenNotifications(options?: { autoFetch?: boolean }) {
  const autoFetch = options?.autoFetch ?? true;

  const unseen = useNotificationsStore((state) => state.unseen);
  const isLoading = useNotificationsStore((state) => state.isLoadingUnseen);
  const error = useNotificationsStore((state) => state.unseenError);
  const fetchUnseen = useNotificationsStore((state) => state.fetchUnseen);
  const markUnseenAsViewed = useNotificationsStore(
    (state) => state.markUnseenAsViewed,
  );

  useEffect(() => {
    if (autoFetch) {
      void fetchUnseen();
    }
  }, [autoFetch, fetchUnseen]);

  const refreshUnseen = useCallback(async () => {
    await fetchUnseen();
  }, [fetchUnseen]);

  const markTopBarAsViewed = useCallback(
    async (notificationIds?: number[]) => {
      try {
        await markUnseenAsViewed(notificationIds);
      } catch (error) {
        toast.error(
          toErrorMessage(error, "Failed to mark notifications as read."),
        );
      }
    },
    [markUnseenAsViewed],
  );

  return {
    unseen,
    unseenCount: unseen.length,
    isLoading,
    error,
    refreshUnseen,
    markTopBarAsViewed,
  };
}
