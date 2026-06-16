"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { managedUserService } from "@/features/users/managed-user/services/managed-user.service";
import type { ManagedUserDetail } from "@/features/users/managed-user/types/managed-user.types";

export function useManagedUserDetail(userId: string | null) {
  const [detail, setDetail] = useState<ManagedUserDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [avatarRevision, setAvatarRevision] = useState(0);
  const requestIdRef = useRef(0);

  const load = useCallback(async (targetUserId: string) => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setIsLoading(true);
    setError(null);

    try {
      const data = await managedUserService.getUser(targetUserId);
      if (requestIdRef.current !== requestId) return data;
      setDetail(data);
      return data;
    } catch (err) {
      if (requestIdRef.current !== requestId) return null;

      const message =
        err instanceof Error
          ? err.message
          : "Unable to load user details. Please retry.";
      setError(message);
      return null;
    } finally {
      if (requestIdRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!userId) {
      setDetail(null);
      setError(null);
      setIsLoading(false);
      return;
    }

    void load(userId);
  }, [userId, load]);

  const setDetailState = useCallback((next: ManagedUserDetail | null) => {
    setDetail(next);
  }, []);

  const bumpAvatarRevision = useCallback(() => {
    setAvatarRevision((current) => current + 1);
  }, []);

  const refetch = useCallback(async () => {
    if (!userId) return null;
    return load(userId);
  }, [load, userId]);

  return {
    detail,
    isLoading,
    error,
    avatarRevision,
    setDetailState,
    bumpAvatarRevision,
    refetch,
  };
}
