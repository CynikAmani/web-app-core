"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";
import { AvatarImage } from "@/features/users/components/avatar-image";
import {
  ProfileAvatarModal,
  type ProfileAvatarModalMode,
} from "@/features/users/components/profile-avatar-modal";
import {
  AVATAR_ACCEPT,
  getInitialsFromName,
  validateAvatarFile,
} from "@/features/users/utils/avatar-file.util";

interface ProfileAvatarControlProps {
  fullname: string;
  avatarUrl: string | null;
  avatarRevision: number;
  isUploading: boolean;
  onUpload?: (file: File) => Promise<void>;
  allowUpload?: boolean;
  className?: string;
}

export function ProfileAvatarControl({
  fullname,
  avatarUrl,
  avatarRevision,
  isUploading,
  onUpload,
  allowUpload = true,
  className,
}: ProfileAvatarControlProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ProfileAvatarModalMode>("view");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const initials = getInitialsFromName(fullname);
  const canUpload = allowUpload && Boolean(onUpload);

  const clearPendingPreview = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setPendingFile(null);
  }, [previewUrl]);

  const closeModal = useCallback(() => {
    clearPendingPreview();
    setModalMode("view");
    setModalOpen(false);
    setLocalError(null);
  }, [clearPendingPreview]);

  const stageFile = useCallback(
    (file: File) => {
      const validationError = validateAvatarFile(file);
      if (validationError) {
        setLocalError(validationError);
        return;
      }

      setLocalError(null);
      clearPendingPreview();
      setPreviewUrl(URL.createObjectURL(file));
      setPendingFile(file);
      setModalMode("preview");
      setModalOpen(true);
    },
    [clearPendingPreview],
  );

  const confirmUpload = useCallback(async () => {
    if (!pendingFile || !onUpload) return;
    try {
      await onUpload(pendingFile);
      closeModal();
    } catch {
      /* toast handled by caller */
    }
  }, [pendingFile, onUpload, closeModal]);

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  return (
    <>
      <button
        type="button"
        disabled={isUploading}
        onClick={() => {
          setModalMode("view");
          setModalOpen(true);
        }}
        className={cn(
          "group relative size-24 overflow-hidden rounded-full",
          "ring-1 ring-border transition-opacity hover:opacity-90",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className,
        )}
        aria-label="View profile photo"
      >
        <AvatarImage
          imageUrl={avatarUrl}
          revision={avatarRevision}
          alt={`${fullname} profile photo`}
          fallbackInitials={initials}
          className="size-full"
        />

        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity",
            "group-hover:opacity-100 group-focus-visible:opacity-100",
            isUploading && "opacity-100",
          )}
        >
          {isUploading ? (
            <Loader2 className="size-6 animate-spin" aria-hidden />
          ) : (
            <span className="text-[10px] font-medium uppercase tracking-wide">
              View
            </span>
          )}
        </span>
      </button>

      {localError && !modalOpen && (
        <p className={cn("text-center text-xs", ui.typography.text.destructive)}>
          {localError}
        </p>
      )}

      {canUpload && (
        <input
          ref={inputRef}
          type="file"
          accept={AVATAR_ACCEPT}
          className="sr-only"
          disabled={isUploading}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) stageFile(file);
            event.target.value = "";
          }}
        />
      )}

      <ProfileAvatarModal
        open={modalOpen}
        mode={modalMode}
        fullname={fullname}
        avatarUrl={avatarUrl}
        avatarRevision={avatarRevision}
        previewUrl={previewUrl}
        initials={initials}
        localError={localError}
        isUploading={isUploading}
        allowUpload={canUpload}
        canConfirmUpload={Boolean(pendingFile)}
        onOpenChange={(open) => {
          if (!open) closeModal();
          else setModalOpen(true);
        }}
        onRequestChangePhoto={() => inputRef.current?.click()}
        onCancelPreview={() => {
          clearPendingPreview();
          setModalMode("view");
          setLocalError(null);
        }}
        onConfirmUpload={() => void confirmUpload()}
      />
    </>
  );
}
