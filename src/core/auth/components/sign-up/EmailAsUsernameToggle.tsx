import { AtSign, Check, Mail, Sparkles } from "lucide-react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { cn } from "@/shared/utils/cn";

interface EmailAsUsernameToggleProps {
  checked: boolean;
  email: string;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function EmailAsUsernameToggle({
  checked,
  email,
  disabled,
  onCheckedChange,
}: EmailAsUsernameToggleProps) {
  const hasEmail = email.trim().length > 0;

  return (
    <label
      htmlFor="useEmailAsUsername"
      className={cn(
        "group relative flex cursor-pointer items-start gap-3.5 overflow-hidden rounded-xl border px-4 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
        checked
          ? "border-brand/45 bg-linear-to-br from-brand/[0.09] via-brand/[0.05] to-transparent shadow-[inset_0_0_0_1px_hsl(var(--brand)/0.14),0_4px_24px_-8px_hsl(var(--brand)/0.35)] ring-1 ring-brand/20 dark:border-brand/35 dark:from-brand/[0.14] dark:via-brand/[0.07] dark:shadow-[inset_0_0_0_1px_hsl(var(--brand)/0.18),0_4px_28px_-6px_hsl(var(--brand)/0.25)] dark:ring-brand/25"
          : "border-border/70 bg-muted/25 hover:border-brand/25 hover:bg-brand/[0.03] dark:border-border/50 dark:bg-muted/10 dark:hover:border-brand/20 dark:hover:bg-brand/[0.05]",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-8 -top-10 size-28 rounded-full blur-2xl transition-opacity duration-500",
          checked ? "bg-brand/20 opacity-100 dark:bg-brand/25" : "opacity-0",
        )}
        aria-hidden
      />

      <Checkbox
        id="useEmailAsUsername"
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        disabled={disabled}
        className={cn(
          "mt-0.5 size-5 shrink-0 rounded-md border-2 transition-all duration-300",
          checked
            ? "scale-105 border-brand bg-brand text-primary-foreground shadow-[0_0_14px_hsl(var(--brand)/0.4)] dark:shadow-[0_0_16px_hsl(var(--brand)/0.35)]"
            : "border-muted-foreground/30 bg-background dark:bg-background/80",
        )}
      />

      <div className="relative min-w-0 flex-1 space-y-1">
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
              checked
                ? "bg-brand/15 text-brand dark:bg-brand/20"
                : "bg-muted/60 text-muted-foreground group-hover:bg-brand/10 group-hover:text-brand dark:bg-muted/40",
            )}
          >
            {checked ? (
              <AtSign className="size-3.5" strokeWidth={2.25} aria-hidden />
            ) : (
              <Mail className="size-3.5" strokeWidth={2.25} aria-hidden />
            )}
          </span>
          <span
            className={cn(
              "text-[13px] font-semibold transition-colors duration-300",
              checked ? "text-brand" : "text-foreground",
            )}
          >
            Use email as username
          </span>
          {checked && (
            <Sparkles
              className="size-3.5 shrink-0 animate-pulse text-brand/80"
              aria-hidden
            />
          )}
        </span>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {checked
            ? "Smart choice — one less credential to remember."
            : "Skip picking a username. We'll mirror your email instead."}
        </p>

        {checked && (
          <div
            className={cn(
              "mt-2 flex max-w-full items-center gap-2 rounded-lg border px-2.5 py-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
              hasEmail
                ? "animate-in fade-in slide-in-from-top-1 border-brand/25 bg-brand/[0.07] dark:border-brand/30 dark:bg-brand/[0.12]"
                : "border-dashed border-border/60 bg-muted/20 dark:bg-muted/15",
            )}
          >
            {hasEmail ? (
              <>
                <Check
                  className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  strokeWidth={2.5}
                  aria-hidden
                />
                <span className="truncate text-[11px] font-medium text-foreground">
                  {email}
                </span>
              </>
            ) : (
              <span className="text-[11px] text-muted-foreground">
                Your email from the previous step will appear here
              </span>
            )}
          </div>
        )}
      </div>
    </label>
  );
}
