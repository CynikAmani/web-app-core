import { MousePointerClick, ShieldCheck } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";

/** Elegant placeholder shown in the workspace before a role is selected. */
export function WorkspaceEmptyState() {
  return (
    <div
      className={ui.compose.card(
        "lg",
        "flex h-full min-h-[24rem] flex-col items-center justify-center gap-6 border-dashed bg-transparent text-center",
      )}
    >
      <div className="relative flex items-center justify-center" aria-hidden>
        <span className="absolute size-32 rounded-full border border-border/60" />
        <span className="absolute size-24 rounded-full border border-border" />
        <span className="absolute size-24 animate-ping rounded-full border border-brand/20 animation-duration-[3s]" />
        <span className="relative flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/20 shadow-[0_8px_30px_-12px_hsl(var(--brand)/0.5)]">
          <ShieldCheck className="size-7" aria-hidden />
        </span>
      </div>

      <div className="flex max-w-sm flex-col gap-2">
        <h3 className={ui.typography.heading.md}>No role in focus</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Select a role from the registry to architect its permission matrix,
          or provision a new role to expand your access model.
        </p>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
        <MousePointerClick className="size-3.5" aria-hidden />
        Pick a role on the left to begin
      </p>
    </div>
  );
}
