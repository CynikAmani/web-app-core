"use client";

import { useCallback, useId, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Loader2, ShieldPlus, X } from "lucide-react";
import { toast } from "sonner";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  isValidRoleKey,
  toRoleKey,
} from "@/features/role-management/utils/role-key.util";
import type {
  CreateRoleDto,
  RoleSummary,
} from "@/features/role-management/types";

interface CreateRoleDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (dto: CreateRoleDto) => Promise<RoleSummary>;
  onCreated: (role: RoleSummary) => void;
}

function normalizeKeyInput(value: string): string {
  return value
    .toUpperCase()
    .replace(/\s+/g, "_")
    .replace(/[^A-Z0-9_]/g, "");
}

/* -------------------------------------------------------------------------- */
/* Premium stacked field — label on top, unmistakable input below             */
/* -------------------------------------------------------------------------- */

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="px-1 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        {title}
      </h3>
      <div
        className={cn(
          "flex flex-col gap-4 rounded-2xl p-4",
          ui.glass.fill,
          ui.glass.innerFrame,
        )}
      >
        {children}
      </div>
    </section>
  );
}

function FieldBlock({
  label,
  hint,
  htmlFor,
  error,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[13px] font-medium text-foreground"
      >
        {label}
      </label>
      {hint ? (
        <p className="-mt-0.5 text-[11px] leading-snug text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p className="text-[11px] text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const fieldInputClass = cn(
  "h-11 w-full rounded-xl border border-border/80 bg-background/70 px-3.5",
  "text-[15px] text-foreground shadow-sm outline-none",
  "placeholder:text-muted-foreground/50",
  "transition-[border-color,box-shadow] duration-150",
  "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25",
  "disabled:cursor-not-allowed disabled:opacity-40",
  "dark:bg-background/50",
  "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
);

const fieldTextareaClass = cn(
  fieldInputClass,
  "h-auto min-h-[5.5rem] resize-none py-3 leading-relaxed",
);

/* -------------------------------------------------------------------------- */

export function CreateRoleDrawer({
  open,
  onOpenChange,
  onCreate,
  onCreated,
}: CreateRoleDrawerProps) {
  const nameId = useId();
  const keyId = useId();
  const descriptionId = useId();

  const [name, setName] = useState("");
  const [key, setKey] = useState("");
  const [isKeyTouched, setIsKeyTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = useCallback(() => {
    setName("");
    setKey("");
    setIsKeyTouched(false);
    setDescription("");
  }, []);

  const handleOpenChange = (next: boolean) => {
    if (isSubmitting) return;
    if (!next) resetForm();
    onOpenChange(next);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!isKeyTouched) setKey(toRoleKey(value));
  };

  const handleKeyChange = (value: string) => {
    setIsKeyTouched(true);
    setKey(normalizeKeyInput(value));
  };

  const isKeyInvalid = key.length > 0 && !isValidRoleKey(key);
  const canSubmit =
    name.trim().length > 0 && isValidRoleKey(key) && !isSubmitting;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    const dto: CreateRoleDto = {
      key,
      name: name.trim(),
      description: description.trim() || undefined,
    };

    setIsSubmitting(true);
    const creation = onCreate(dto);

    toast.promise(creation, {
      loading: "Provisioning global system role...",
      success: (role) => ({
        message: "Role successfully initialized.",
        description: `${role.name} is now part of your access architecture.`,
      }),
      error: (error: unknown) =>
        error instanceof Error
          ? error.message
          : "Role provisioning failed. Please retry.",
    });

    try {
      const role = await creation;
      resetForm();
      onOpenChange(false);
      onCreated(role);
    } catch {
      // Failure surfaced via toast.promise.
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]",
            "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-300",
          )}
        />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-full max-w-[26rem] flex-col outline-none",
            "border-l border-white/20 bg-background/80 backdrop-blur-2xl",
            "shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.25)]",
            "dark:border-white/10 dark:bg-background/70",
            "data-open:animate-in data-open:slide-in-from-right data-closed:animate-out data-closed:slide-out-to-right duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 h-48",
              ui.glass.specular,
            )}
          />

          <header className="relative flex shrink-0 items-start justify-between gap-4 px-6 pt-6 pb-2">
            <div className="flex items-start gap-3.5">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-[14px]",
                  ui.glass.fill,
                  ui.glass.innerFrame,
                  "text-brand shadow-sm",
                )}
              >
                <ShieldPlus className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="flex flex-col gap-0.5 pt-0.5">
                <DialogPrimitive.Title className="text-[22px] font-semibold tracking-tight text-foreground">
                  New Role
                </DialogPrimitive.Title>
                <p className="text-[13px] leading-snug text-muted-foreground">
                  Define identity — permissions come next.
                </p>
              </div>
            </div>

            <DialogPrimitive.Close
              className={cn(
                ui.compose.glassButton("sm", "size-9 rounded-full px-0"),
                "shrink-0",
              )}
              aria-label="Close"
            >
              <X className="size-4" aria-hidden />
            </DialogPrimitive.Close>
          </header>

          <form
            onSubmit={handleSubmit}
            className="relative flex min-h-0 flex-1 flex-col"
          >
            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
              <FormSection title="Identity">
                <FieldBlock
                  label="Role name"
                  hint="The friendly name people see across the app."
                  htmlFor={nameId}
                >
                  <input
                    id={nameId}
                    value={name}
                    onChange={(event) => handleNameChange(event.target.value)}
                    placeholder="Operations Manager"
                    autoComplete="off"
                    autoFocus
                    maxLength={64}
                    disabled={isSubmitting}
                    className={fieldInputClass}
                  />
                </FieldBlock>

                <FieldBlock
                  label="System key"
                  hint={
                    isKeyTouched
                      ? "Permanent identifier — cannot be changed after creation."
                      : "Auto-filled from the role name. Edit only if you need a custom key."
                  }
                  htmlFor={keyId}
                  error={
                    isKeyInvalid
                      ? "Must be UPPERCASE_SNAKE_CASE and start with a letter."
                      : undefined
                  }
                >
                  <input
                    id={keyId}
                    value={key}
                    onChange={(event) => handleKeyChange(event.target.value)}
                    placeholder="OPERATIONS_MANAGER"
                    autoComplete="off"
                    maxLength={48}
                    disabled={isSubmitting}
                    aria-invalid={isKeyInvalid || undefined}
                    className={cn(
                      fieldInputClass,
                      "font-mono text-[13px] tracking-wide",
                    )}
                  />
                </FieldBlock>
              </FormSection>

              <FormSection title="Details">
                <FieldBlock
                  label="Description"
                  hint="Optional — helps admins understand what this role is for."
                  htmlFor={descriptionId}
                >
                  <textarea
                    id={descriptionId}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Manages day-to-day loan operations and portfolio oversight."
                    rows={3}
                    maxLength={240}
                    disabled={isSubmitting}
                    className={fieldTextareaClass}
                  />
                  <div className="flex justify-end">
                    <span className="text-[11px] tabular-nums text-muted-foreground/50">
                      {description.length}/240
                    </span>
                  </div>
                </FieldBlock>
              </FormSection>
            </div>

            <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-border bg-muted/40 px-6 py-4">
              <DialogPrimitive.Close
                className={ui.compose.button("ghost", "md")}
                disabled={isSubmitting}
              >
                Cancel
              </DialogPrimitive.Close>
              <button
                type="submit"
                disabled={!canSubmit}
                className={ui.compose.button("brand", "md", "min-w-32")}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Creating…
                  </>
                ) : (
                  "Create Role"
                )}
              </button>
            </footer>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
