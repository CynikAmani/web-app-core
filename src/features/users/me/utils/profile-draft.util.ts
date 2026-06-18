import { parsePhoneLocalDigits } from "@/core/auth/utils/phone.util";
import type { MeProfile } from "@/features/users/me/types/me.types";
import type { PersonalDetailsDraft } from "@/features/users/me/store/me.store";

export function isPersonalDraftDirty(
  profile: MeProfile,
  draft: PersonalDetailsDraft,
): boolean {
  return (
    draft.fullname !== profile.fullname ||
    draft.email !== (profile.email ?? "") ||
    draft.phone !== parsePhoneLocalDigits(profile.phone) ||
    draft.nationalId !== (profile.nationalId ?? "") ||
    draft.genderId !==
      (profile.genderId != null ? String(profile.genderId) : "") ||
    draft.districtId !==
      (profile.districtId != null ? String(profile.districtId) : "")
  );
}
