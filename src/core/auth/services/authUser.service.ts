import { useAuthStore } from "@/core/auth/store/auth.store";
import type { AuthUser } from "@/core/auth/types/auth.types";

/**
 * Imperative read accessors for the signed-in user snapshot.
 * Use {@link useAuthUser} in React components for reactive updates.
 */
export class AuthUserService {
  static getUser(): AuthUser | null {
    return useAuthStore.getState().user;
  }

  static getUserId(): string | null {
    return useAuthStore.getState().user?.userId ?? null;
  }

  static getRoles(): readonly string[] {
    return useAuthStore.getState().user?.roles ?? [];
  }

  static getPermissions(): readonly string[] {
    return useAuthStore.getState().user?.permissions ?? [];
  }
}
