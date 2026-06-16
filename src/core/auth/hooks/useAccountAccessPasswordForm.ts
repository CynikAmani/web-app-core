"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/core/http/errors/api.error";
import { AUTH_PATH } from "@/core/auth/config/auth.routes";
import { accountAccessService } from "@/core/auth/services/account-access.service";
import type { AccountAccessFlow } from "@/core/auth/types/account-access.types";

const SUCCESS_REDIRECT_DELAY_MS = 2_000;

function toErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

interface UseAccountAccessPasswordFormOptions {
  userId: string;
  token: string;
  flow: AccountAccessFlow;
}

export function useAccountAccessPasswordForm({
  userId,
  token,
  flow,
}: UseAccountAccessPasswordFormOptions) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const missingToken = useMemo(() => !token.trim(), [token]);
  const missingUserId = useMemo(() => !userId.trim(), [userId]);

  const initError = useMemo(() => {
    if (missingUserId) return "This link is missing a valid user identifier.";
    if (missingToken) {
      return flow === "setup"
        ? "Your setup link is invalid or incomplete. Request a new invitation link."
        : "Your recovery link is invalid or incomplete. Request a new reset link.";
    }
    return null;
  }, [flow, missingToken, missingUserId]);

  const submitPassword = useCallback(
    async (newPassword: string) => {
      if (initError || isPending || isSuccess) return false;

      setIsPending(true);
      setError(null);

      try {
        await accountAccessService.setPassword({
          userId: userId.trim(),
          token: token.trim(),
          newPassword,
        });
        setIsSuccess(true);
        return true;
      } catch (err) {
        setError(toErrorMessage(err, "Unable to update your password. Please retry."));
        return false;
      } finally {
        setIsPending(false);
      }
    },
    [initError, isPending, isSuccess, token, userId],
  );

  useEffect(() => {
    if (!isSuccess) return;

    const timeout = window.setTimeout(() => {
      router.push(AUTH_PATH);
    }, SUCCESS_REDIRECT_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [isSuccess, router]);

  return {
    initError,
    error,
    isPending,
    isSuccess,
    submitPassword,
  };
}
