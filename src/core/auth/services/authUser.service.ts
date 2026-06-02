import { useAuthStore } from "@/core/auth/store/auth.store";
import type { AuthUser } from "@/core/auth/types/auth.types";

export class AuthUserService {
  static getUser(): AuthUser | null {
    return useAuthStore.getState().user;
  }

  static getUserId(): string | null {
    return useAuthStore.getState().user?.userId ?? null;
  }
}
