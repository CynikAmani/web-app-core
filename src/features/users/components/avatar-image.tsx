"use client";

import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { resolveAvatarSrc } from "@/features/users/utils/avatar-url.util";

interface AvatarImageProps {
  imageUrl: string | null;
  revision?: number;
  alt: string;
  className?: string;
  fallbackInitials?: string;
  fallbackTextClassName?: string;
}

export function AvatarImage({
  imageUrl,
  revision = 0,
  alt,
  className,
  fallbackInitials,
  fallbackTextClassName = "text-2xl font-medium tracking-tight",
}: AvatarImageProps) {
  const [failed, setFailed] = useState(false);
  const src = resolveAvatarSrc(imageUrl, revision);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl, revision]);

  if (!src || failed) {
    return (
      <div
        className={cn(
          "flex size-full items-center justify-center bg-muted text-muted-foreground",
          className,
        )}
      >
        {fallbackInitials ? (
          <span className={fallbackTextClassName}>
            {fallbackInitials}
          </span>
        ) : (
          <UserRound className="size-10 opacity-40" aria-hidden />
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={cn("size-full object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
