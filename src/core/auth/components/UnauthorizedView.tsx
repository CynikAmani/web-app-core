"use client";

import { AccessFallbackView } from "@/core/auth/components/AccessFallbackView";

/** Session-level access messaging inside {@link AuthShell}. */
export function UnauthorizedView() {
  return <AccessFallbackView layout="shell" variant="auto" />;
}
