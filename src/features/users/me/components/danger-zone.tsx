"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import {
  profileFieldClass,
  profileLabelClass,
} from "@/features/users/components/profile-form.styles";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

const CONFIRMATION_PHRASE = "DELETE MY ACCOUNT";

interface DangerZoneProps {
  isDeleting: boolean;
  onDelete: () => Promise<boolean>;
}

export function DangerZone({ isDeleting, onDelete }: DangerZoneProps) {
  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const canDelete = confirmation === CONFIRMATION_PHRASE;

  function handleClose() {
    setOpen(false);
    setConfirmation("");
  }

  return (
    <div className={ui.layout.stack.lg}>
      <div
        className={cn(
          ui.surface.inset,
          "border-destructive/20 bg-destructive/5 px-4 py-4 dark:bg-destructive/10",
        )}
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
          <div className={ui.layout.stack.sm}>
            <p className={cn("text-sm leading-relaxed", ui.typography.text.secondary)}>
              This soft-deletes your account and signs you out immediately. Only a
              system administrator can restore a deleted account — you will not be
              able to recover access on your own.
            </p>
          </div>
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!next) handleClose();
          else setOpen(true);
        }}
      >
        <DialogTrigger asChild>
          <button
            type="button"
            disabled={isDeleting}
            className={cn(
              ui.compose.button("destructive", "sm"),
              "gap-2 shadow-md",
            )}
          >
            <Trash2 className="size-4" aria-hidden />
            Delete my account
          </button>
        </DialogTrigger>

        <DialogContent className={cn(ui.surface.elevated, "sm:max-w-md")} showCloseButton>
          <DialogHeader>
            <DialogTitle className="text-destructive">Delete account?</DialogTitle>
            <DialogDescription>
              Your account will be soft-deleted. Only a system administrator can
              restore it. Type{" "}
              <span className="font-mono text-foreground">{CONFIRMATION_PHRASE}</span>{" "}
              to confirm.
            </DialogDescription>
          </DialogHeader>

          <div className={ui.layout.stack.sm}>
            <Label htmlFor="delete-confirmation" className={profileLabelClass}>
              Confirmation
            </Label>
            <Input
              id="delete-confirmation"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder={CONFIRMATION_PHRASE}
              autoComplete="off"
              disabled={isDeleting}
              className={profileFieldClass}
            />
          </div>

          <DialogFooter className="gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleClose}
              disabled={isDeleting}
              className={cn(ui.compose.glassButton("sm"), "w-full sm:w-auto")}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canDelete || isDeleting}
              className={cn(
                ui.compose.button("destructive", "sm"),
                "w-full gap-2 sm:w-auto",
              )}
              onClick={async () => {
                const deleted = await onDelete();
                if (deleted) handleClose();
              }}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Deleting…
                </>
              ) : (
                <>
                  <Trash2 className="size-4" aria-hidden />
                  Confirm delete
                </>
              )}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
