"use client";

import Link from "next/link";
import { ShieldAlert, Home, ArrowLeft } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";

export function UnauthorizedView() {
  return (
    <div
      className={`${ui.compose.card("md")} w-full max-w-md text-center ${ui.layout.stack.md}`}
    >
      <div className="flex justify-center">
        <div className="rounded-full bg-destructive/10 p-4">
          <ShieldAlert className="size-16 text-destructive" aria-hidden />
        </div>
      </div>

      <div className={ui.layout.stack.md}>
        <h1 className={ui.typography.heading.lg}>Access Denied</h1>
        <p className={ui.typography.text.secondary}>
          You don&apos;t have permission to access this page. Please contact
          your administrator if you believe this is a mistake.
        </p>
      </div>

      <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className={ui.compose.button("brand", "md")}>
          <Home className="mr-2 size-4" aria-hidden />
          Go to Home
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className={ui.compose.button("outline", "md")}
        >
          <ArrowLeft className="mr-2 size-4" aria-hidden />
          Go Back
        </button>
      </div>
    </div>
  );
}
