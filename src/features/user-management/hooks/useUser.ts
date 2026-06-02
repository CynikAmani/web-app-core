"use client";

import { useAuthStore } from "@/core/auth/store/auth.store";
import type { UserProfile } from "@/features/user-management/types";

export function useUser(): UserProfile | null {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  return {
    userId: user.userId,
    fullname: user.fullname,
    email: user.email,
  };
}
