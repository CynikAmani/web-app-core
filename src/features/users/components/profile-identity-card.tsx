"use client";

import type { ReactNode } from "react";
import { AtSign, Mail, UserRound } from "lucide-react";
import { AvatarImage } from "@/features/users/components/avatar-image";
import type { MeProfile } from "@/features/users/me/types/me.types";
import { getInitials } from "@/shared/components/layout/utils/user-display.utils";
import { ui } from "@/shared/config/uiClasses";
import { cn } from "@/shared/utils/cn";

export interface ProfileIdentity {
  userId: string;
  fullname: string;
  email: string | null;
  avatarUrl: string | null;
}

interface ProfileIdentityCardProps {
  profile: ProfileIdentity;
  /** When set, replaces the static avatar (e.g. upload control on the profile page). */
  avatarSlot?: ReactNode;
  className?: string;
}

function IdentityRow({
  icon: Icon,
  children,
}: {
  icon: typeof Mail;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2 text-sm", ui.typography.text.secondary)}>
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="truncate">{children}</span>
    </div>
  );
}

export function ProfileIdentityCard({
  profile,
  avatarSlot,
  className,
}: ProfileIdentityCardProps) {
  const initials = getInitials(profile.fullname);

  return (
    <div className={cn(ui.surface.inset, "p-4 sm:p-5", className)}>
      <div className="flex items-center gap-4">
        {avatarSlot ?? (
          <div className="size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-border">
            <AvatarImage
              imageUrl={profile.avatarUrl}
              alt={profile.fullname}
              fallbackInitials={initials}
              fallbackTextClassName="text-lg font-medium tracking-tight"
            />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className={cn("flex min-w-0 items-center gap-2", ui.typography.text.primary)}>
            <UserRound
              className={cn("size-4 shrink-0", ui.typography.text.secondary)}
              aria-hidden
            />
            <span className="truncate font-medium">{profile.fullname}</span>
          </div>
          <IdentityRow icon={Mail}>
            {profile.email ?? "No email linked"}
          </IdentityRow>
          <IdentityRow icon={AtSign}>{profile.userId}</IdentityRow>
        </div>
      </div>
    </div>
  );
}
