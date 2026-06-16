"use client";

import { Camera, Check, Loader2, UserRound, X } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { resolveAvatarSrc } from "@/features/users/utils/avatar-url.util";

export type ProfileAvatarModalMode = "view" | "preview";

export const profileAvatarPhotoFrameClass =
  "mx-auto aspect-square w-full max-w-[min(100%,16rem)] overflow-hidden rounded-xl bg-muted sm:max-w-[18rem] md:max-w-[20rem]";

const modalActionClass = cn(
  ui.compose.button("outline", "md"),
  "h-11 min-h-11 w-full gap-1.5 px-2 text-sm sm:px-4",
);

const modalPrimaryClass = cn(
  ui.compose.button("brand", "md"),
  "h-11 min-h-11 w-full gap-1.5 px-2 text-sm sm:px-4",
);

interface ProfileAvatarModalProps {
  open: boolean;
  mode: ProfileAvatarModalMode;
  fullname: string;
  avatarUrl: string | null;
  avatarRevision: number;
  previewUrl: string | null;
  initials: string;
  localError: string | null;
  isUploading: boolean;
  allowUpload?: boolean;
  canConfirmUpload: boolean;
  onOpenChange: (open: boolean) => void;
  onRequestChangePhoto: () => void;
  onCancelPreview: () => void;
  onConfirmUpload: () => void;
}

function PhotoFallback({ initials }: { initials: string }) {
  return (
    <div
      className={cn(
        profileAvatarPhotoFrameClass,
        "flex items-center justify-center text-muted-foreground",
      )}
    >
      {initials ? (
        <span className="text-5xl font-medium tracking-tight text-foreground/70">
          {initials}
        </span>
      ) : (
        <UserRound className="size-16 opacity-40" aria-hidden />
      )}
    </div>
  );
}

export function ProfileAvatarModal({
  open,
  mode,
  fullname,
  avatarUrl,
  avatarRevision,
  previewUrl,
  initials,
  localError,
  isUploading,
  allowUpload = true,
  canConfirmUpload,
  onOpenChange,
  onRequestChangePhoto,
  onCancelPreview,
  onConfirmUpload,
}: ProfileAvatarModalProps) {
  const currentPhotoSrc = resolveAvatarSrc(avatarUrl, avatarRevision);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(ui.surface.elevated, "gap-4 sm:max-w-md")}
        showCloseButton
      >
        <DialogHeader>
          <DialogTitle>
            {mode === "preview" ? "Preview new photo" : "Profile photo"}
          </DialogTitle>
          <DialogDescription>
            {mode === "preview"
              ? "Review your new photo before saving."
              : allowUpload
                ? "View your photo or choose a new one to upload."
                : "View profile photo."}
          </DialogDescription>
        </DialogHeader>

        <div className={ui.layout.stack.sm}>
          {mode === "preview" && previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="New profile photo preview"
              className={cn(
                profileAvatarPhotoFrameClass,
                "object-cover ring-1 ring-border",
              )}
            />
          ) : currentPhotoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentPhotoSrc}
              alt={`${fullname} profile photo`}
              className={cn(
                profileAvatarPhotoFrameClass,
                "object-cover ring-1 ring-border",
              )}
            />
          ) : (
            <PhotoFallback initials={initials} />
          )}

          {localError && (
            <p className={cn("text-center text-xs", ui.typography.text.destructive)}>
              {localError}
            </p>
          )}

          {allowUpload && (
            <p className={cn("text-center text-xs", ui.typography.text.muted)}>
              JPEG, PNG, WebP, or GIF · max 5 MB
            </p>
          )}
        </div>

        <div
          className={cn(
            "grid w-full gap-2 pt-1",
            mode === "view" && !allowUpload ? "grid-cols-1" : "grid-cols-2",
          )}
        >
          {mode === "view" ? (
            <>
              <Button
                type="button"
                variant="outline"
                className={cn(
                  modalActionClass,
                  !allowUpload && "col-span-1",
                )}
                onClick={() => onOpenChange(false)}
              >
                Close
              </Button>
              {allowUpload && (
                <Button
                  type="button"
                  className={modalPrimaryClass}
                  disabled={isUploading}
                  onClick={onRequestChangePhoto}
                >
                  <Camera className="size-4 shrink-0" aria-hidden />
                  <span className="truncate">
                    <span className="sm:hidden">Change</span>
                    <span className="hidden sm:inline">Change photo</span>
                  </span>
                </Button>
              )}
            </>
          ) : (
            <>
              <Button
                type="button"
                variant="outline"
                className={modalActionClass}
                disabled={isUploading}
                onClick={onCancelPreview}
              >
                <X className="size-4 shrink-0" aria-hidden />
                Cancel
              </Button>
              <Button
                type="button"
                className={modalPrimaryClass}
                disabled={!canConfirmUpload || isUploading}
                onClick={onConfirmUpload}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden />
                    <span className="truncate">Saving…</span>
                  </>
                ) : (
                  <>
                    <Check className="size-4 shrink-0" aria-hidden />
                    <span className="truncate">
                      <span className="sm:hidden">Save</span>
                      <span className="hidden sm:inline">Save photo</span>
                    </span>
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
