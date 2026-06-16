"use client";

import type { LucideIcon } from "lucide-react";
import { AlertTriangle, Loader2, ShieldCheck } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

interface AdminActionConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  isPending?: boolean;
  onConfirm: () => void | Promise<void>;
}

export function AdminActionConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  isPending = false,
  onConfirm,
}: AdminActionConfirmDialogProps) {
  const isDestructive = variant === "destructive";
  const Icon: LucideIcon = isDestructive ? AlertTriangle : ShieldCheck;

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => !isPending && onOpenChange(next)}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-[60] bg-black/35 backdrop-blur-[3px]",
            "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-200",
          )}
        />

        <DialogPrimitive.Content
          className={cn(
            "fixed top-1/2 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-[22rem] -translate-x-1/2 -translate-y-1/2 outline-none",
            "overflow-hidden rounded-2xl border border-white/20 bg-background/95 shadow-2xl backdrop-blur-xl",
            "dark:border-white/10 dark:bg-zinc-950/95",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 duration-200",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-28",
              ui.glass.specular,
            )}
          />

          <div className="relative px-5 pt-5 pb-4">
            <div className="flex items-start gap-3.5">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-[14px]",
                  ui.glass.fill,
                  ui.glass.innerFrame,
                  isDestructive ? "text-destructive" : "text-brand",
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              </span>

              <div className="min-w-0 pt-0.5">
                <DialogPrimitive.Title className="text-base font-semibold tracking-tight text-foreground">
                  {title}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </DialogPrimitive.Description>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-border/60 bg-muted/30 px-5 py-4 dark:bg-white/[0.03]">
            <DialogPrimitive.Close
              disabled={isPending}
              className={ui.compose.button("ghost", "md")}
            >
              {cancelLabel}
            </DialogPrimitive.Close>

            <button
              type="button"
              disabled={isPending}
              onClick={() => void onConfirm()}
              className={cn(
                ui.compose.button(
                  isDestructive ? "destructive" : "brand",
                  "md",
                  "min-w-[7.5rem]",
                ),
              )}
            >
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Working…
                </>
              ) : (
                confirmLabel
              )}
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
