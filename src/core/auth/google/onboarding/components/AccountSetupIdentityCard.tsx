"use client";

import { Mail, UserRound } from "lucide-react";
import { AvatarImage } from "@/features/users";
import type { MeProfile } from "@/features/users/me/types/me.types";

interface AccountSetupIdentityCardProps {
  profile: MeProfile;
}

function profileInitials(fullname: string): string {
  return fullname
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function AccountSetupIdentityCard({ profile }: AccountSetupIdentityCardProps) {
  const initials = profileInitials(profile.fullname);

  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Linked with Google
      </p>

      <div className="flex items-center gap-4">
        <div className="size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-slate-700/80">
          <AvatarImage
            imageUrl={profile.avatarUrl}
            alt={profile.fullname}
            fallbackInitials={initials}
            fallbackTextClassName="text-lg font-medium tracking-tight"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2 text-slate-100">
            <UserRound className="size-4 shrink-0 text-slate-400" aria-hidden />
            <span className="truncate font-medium">{profile.fullname}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Mail className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{profile.email ?? "No email linked"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
