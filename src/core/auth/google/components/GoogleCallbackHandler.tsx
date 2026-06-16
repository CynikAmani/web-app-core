"use client";

import { Loader2 } from "lucide-react";
import { useGoogleOAuthCallback } from "@/core/auth/google/hooks/useGoogleOAuthCallback";

export function GoogleCallbackHandler() {
  useGoogleOAuthCallback();

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-slate-100"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative flex size-14 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full bg-slate-800/60 blur-md"
          aria-hidden
        />
        <Loader2
          className="relative size-9 animate-spin text-slate-300"
          aria-hidden
        />
      </div>

      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
        Signing you in
      </p>
      <p className="mt-2 text-sm tracking-wide text-slate-500">
        Completing Google authentication…
      </p>
    </div>
  );
}
