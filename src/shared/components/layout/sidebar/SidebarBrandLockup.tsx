import Link from "next/link";
import { AuthBrandMark } from "@/core/auth/components/AuthBrandMark";
import { cn } from "@/shared/utils/cn";

const DASHBOARD_HOME = "/app/dashboard";

export function SidebarBrandLockup() {
  return (
    <Link
      href={DASHBOARD_HOME}
      className={cn(
        "flex min-w-0 flex-1 items-center gap-2 overflow-visible rounded-md outline-none",
        "transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand/30",
      )}
      aria-label="Dashboard home"
    >
      <AuthBrandMark size="shell" />

      <div className="relative min-w-0 pl-2.5">
        <span
          aria-hidden
          className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-brand/5 via-brand/45 to-brand/10"
        />

        <div className="flex min-w-0 flex-col gap-1 leading-none">
          <span
            className={cn(
              "truncate font-mono text-[15px] font-bold uppercase tracking-[0.11em]",
              "bg-linear-to-r from-brand via-brand to-brand-dark bg-clip-text text-transparent",
              "drop-shadow-[0_1px_10px_hsl(var(--brand)/0.22)]",
            )}
          >
            Xander
          </span>
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-[0.26em] text-brand/80">
            Creditors
          </span>
        </div>
      </div>
    </Link>
  );
}
