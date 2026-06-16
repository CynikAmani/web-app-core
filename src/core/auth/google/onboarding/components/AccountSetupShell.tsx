"use client";

import type { ReactNode } from "react";
import { AuthBrandMark } from "@/core/auth/components/AuthBrandMark";

interface AccountSetupShellProps {
  children: ReactNode;
}

export function AccountSetupShell({ children }: AccountSetupShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--brand)/0.12),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-[10%] size-96 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />

      <header className="relative z-10 px-6 py-5">
        <AuthBrandMark size="shell" imgClassName="brightness-110" />
      </header>

      <main className="relative z-10 flex flex-1 items-start justify-center px-6 pb-12 pt-4">
        <div className="w-full max-w-xl rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
