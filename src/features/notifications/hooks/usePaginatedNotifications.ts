"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/core/http";
import { notificationsService } from "@/features/notifications/services/notifications.service";
import { filterTabToNotificationType } from "@/features/notifications/utils/notification-display.util";
import type {
  NotificationFilterTab,
  SystemNotification,
} from "@/features/notifications/types/notifications.types";

const DEFAULT_PAGE_SIZE = 30;

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

export function usePaginatedNotifications(activeTab: NotificationFilterTab) {
  const [items, setItems] = useState<SystemNotification[]>([]);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestIdRef = useRef(0);
  const activeType = filterTabToNotificationType(activeTab);

  const fetchPage = useCallback(
    async (cursor?: number, append = false) => {
      const requestId = requestIdRef.current + 1;
      requestIdRef.current = requestId;

      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
        setError(null);
      }

      try {
        const result = await notificationsService.getNotifications({
          type: activeType,
          cursor,
          limit: DEFAULT_PAGE_SIZE,
        });

        if (requestIdRef.current !== requestId) return;

        setItems((current) =>
          append ? [...current, ...result.data] : result.data,
        );
        setNextCursor(result.nextCursor);
      } catch (err) {
        if (requestIdRef.current !== requestId) return;

        setError(toErrorMessage(err, "Unable to load notifications."));
        if (!append) {
          setItems([]);
          setNextCursor(null);
        }
      } finally {
        if (requestIdRef.current === requestId) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [activeType],
  );

  useEffect(() => {
    setItems([]);
    setNextCursor(null);
    void fetchPage();
  }, [fetchPage]);

  const loadMore = useCallback(async () => {
    if (!nextCursor || isLoadingMore || isLoading) return;
    await fetchPage(nextCursor, true);
  }, [fetchPage, isLoading, isLoadingMore, nextCursor]);

  const refetch = useCallback(async () => {
    setItems([]);
    setNextCursor(null);
    await fetchPage();
  }, [fetchPage]);

  return {
    items,
    nextCursor,
    isLoading,
    isLoadingMore,
    error,
    hasMore: nextCursor != null,
    loadMore,
    refetch,
  };
}
