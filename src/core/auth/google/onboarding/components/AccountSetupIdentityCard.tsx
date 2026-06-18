"use client";

import { ProfileIdentityCard } from "@/features/users/components/profile-identity-card";
import type { MeProfile } from "@/features/users/me/types/me.types";

interface AccountSetupIdentityCardProps {
  profile: MeProfile;
}

export function AccountSetupIdentityCard({ profile }: AccountSetupIdentityCardProps) {
  return <ProfileIdentityCard profile={profile} />;
}
