import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthUser, LoginResponse, TokenPair } from "@/core/auth/types/auth.types";
import {
  buildAuthUserFromLogin,
} from "@/core/auth/utils/profile-completion.util";

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  /** False until persisted session data is restored from storage. */
  hasHydrated: boolean;
  isLoading: boolean;
  setAuth: (data: LoginResponse) => void;
  setTokens: (tokens: TokenPair) => void;
  updateUser: (patch: Partial<AuthUser>) => void;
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
          user: buildAuthUserFromLogin(data.user),
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          isLoading: false,
        }),
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),
      updateUser: (patch) =>
        set((state) =>
          state.user
            ? { user: { ...state.user, ...patch } }
            : state,
        ),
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
