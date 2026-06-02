"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthMutation } from "@/core/auth/hooks/useAuthMutation";

interface UseSignInFormOptions {
  onSuccessRedirect?: string;
}

export function useSignInForm({
  onSuccessRedirect = "/app/dashboard",
}: UseSignInFormOptions = {}) {
  const router = useRouter();
  const { signin, isPending, error, clearError } = useAuthMutation();
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      clearError();

      try {
        await signin({ identity, password });
        router.push(onSuccessRedirect);
      } catch {
        // Error surfaced via hook state.
      }
    },
    [clearError, identity, onSuccessRedirect, password, router, signin],
  );

  return {
    identity,
    setIdentity,
    password,
    setPassword,
    onSubmit,
    isPending,
    error,
  };
}
