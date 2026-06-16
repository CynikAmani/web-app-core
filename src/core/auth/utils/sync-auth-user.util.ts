import { useAuthStore } from "@/core/auth/store/auth.store";
import type { MeProfile } from "@/features/users/me/types/me.types";

export function syncAuthFromProfile(profile: MeProfile): void {
  useAuthStore.getState().updateUser({
    fullname: profile.fullname,
    email: profile.email,
    avatarUrl: profile.avatarUrl,
    nationalId: profile.nationalId,
    phone: profile.phone,
    genderId: profile.genderId,
    districtId: profile.districtId,
    isNewUser: false,
  });
}
