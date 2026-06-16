"use client";

import { UserRound } from "lucide-react";
import { useAuthUser } from "@/core/auth/hooks/useAuthUser";
import { AvatarImage } from "@/features/users/components/avatar-image";
import { useMeStore } from "@/features/users/me/store/me.store";
import { getInitials } from "@/shared/components/layout/utils/user-display.utils";
import { cn } from "@/shared/utils/cn";

interface UserNavAvatarProps {
  className?: string;
  fallbackTextClassName?: string;
  statusDotClassName?: string;
}

export function UserNavAvatar({
  className,
  fallbackTextClassName,
  statusDotClassName,
}: UserNavAvatarProps) {
  const { user } = useAuthUser();
  const avatarRevision = useMeStore((state) => state.avatarRevision);
  const displayName = user?.fullname?.trim() || "User";
  const initials = getInitials(displayName);

  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        className,
      )}
    >
      {user ? (
        <AvatarImage
          imageUrl={user.avatarUrl}
          revision={avatarRevision}
          alt={`${displayName} avatar`}
          fallbackInitials={initials}
          fallbackTextClassName={fallbackTextClassName}
          className="size-full"
        />
      ) : (
        <UserRound className="size-3.5 text-muted-foreground" aria-hidden />
      )}

      {statusDotClassName ? (
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-0.5 -right-0.5 rounded-full border border-background",
            statusDotClassName,
          )}
        />
      ) : null}
    </span>
  );
}
