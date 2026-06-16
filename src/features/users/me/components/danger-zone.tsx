"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/button";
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
const fieldClass = cn(ui.compose.input(), "h-10");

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
          ui.layout.stack.sm,
          "rounded-lg bg-destructive/5 px-4 py-4 dark:bg-destructive/10",
        )}
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />
          <div className={ui.layout.stack.sm}>
            <h2 className="text-base font-medium text-foreground">Delete account</h2>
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
          <Button
            variant="destructive"
            disabled={isDeleting}
            className={cn(ui.compose.button("destructive", "lg"), "h-11 w-full gap-2 sm:w-auto")}
          >
            <Trash2 className="size-4" aria-hidden />
            Delete my account
          </Button>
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
            <Label htmlFor="delete-confirmation" className="text-sm text-muted-foreground">
              Confirmation
            </Label>
            <Input
              id="delete-confirmation"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder={CONFIRMATION_PHRASE}
              autoComplete="off"
              disabled={isDeleting}
              className={fieldClass}
            />
          </div>

          <DialogFooter className="gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isDeleting}
              className={cn(ui.compose.button("outline", "md"), "h-11 w-full sm:w-auto")}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={!canDelete || isDeleting}
              className={cn(ui.compose.button("destructive", "md"), "h-11 w-full sm:w-auto")}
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
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
