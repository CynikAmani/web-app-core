import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthUser, LoginResponse, TokenPair } from "@/core/auth/types/auth.types";

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  /** False until persisted session data is restored from storage. */
  hasHydrated: boolean;
  isLoading: boolean;
  setAuth: (data: LoginResponse) => void;
  setTokens: (tokens: TokenPair) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      hasHydrated: false,
      isLoading: false,
      setAuth: (data) =>
        set({
          user: {
            userId: data.user.userId,
            fullname: data.user.fullname,
            email: data.user.email,
            isBlocked: data.user.isBlocked,
            roles: data.user.roles || [],
            permissions: data.user.permissions || [],
          },
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          isLoading: false,
        }),
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),
      clearAuth: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isLoading: false,
        }),
    }),
    {
      name: "xc-auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
);
