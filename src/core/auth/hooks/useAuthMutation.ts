"use client";

import { useCallback, useState } from "react";
import { ApiError } from "@/core/http";
import { navigateTo } from "@/shared/utils/navigateTo";
import { authService } from "@/core/auth/services/auth.service";
import { HOME_PATH } from "@/core/auth/config/auth.routes";
import { useAuthStore } from "@/core/auth/store/auth.store";
import { useAuthSession } from "@/core/auth/hooks/useAuthSession";
import type {
  AuthUser,
  SigninPayload,
  SignupPayload,
} from "@/core/auth/types/auth.types";

function toErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

export function useAuthMutation() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, isAuthenticated, isLoading } = useAuthSession();

  const signin = useCallback(async (payload: SigninPayload): Promise<AuthUser> => {
    setIsPending(true);
    setError(null);
    try {
      const data = await authService.signin(payload);
      useAuthStore.getState().setAuth(data);
      return data.user;
    } catch (err) {
      const message = toErrorMessage(err, "Failed to sign in");
      setError(message);
      throw err;
    } finally {
      setIsPending(false);
    }
  }, []);

  const signup = useCallback(async (payload: SignupPayload): Promise<AuthUser> => {
    setIsPending(true);
    setError(null);
    try {
      const data = await authService.signup(payload);
      useAuthStore.getState().setAuth(data);
      return data.user;
    } catch (err) {
      const message = toErrorMessage(err, "Failed to create account");
      setError(message);
      throw err;
    } finally {
      setIsPending(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsPending(true);
    setError(null);
    try {
      await authService.logout();
    } catch (err) {
      const message = toErrorMessage(err, "Failed to sign out");
      setError(message);
    } finally {
      useAuthStore.getState().clearAuth();
      setIsPending(false);
      navigateTo(HOME_PATH);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return {
    signin,
    signup,
    logout,
    isPending,
    error,
    clearError,
    user,
    isAuthenticated,
    isLoading: isLoading || isPending,
  };
}
