"use client";

import { Loader2 } from "lucide-react";

export function AuthSessionFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="space-y-4 text-center">
        <Loader2 className="mx-auto size-12 animate-spin text-brand" />
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">
            Verifying credentials
          </p>
          <p className="text-xs text-muted-foreground">Please wait...</p>
        </div>
      </div>
    </div>
  );
}
