export const OAUTH_PENDING_NATIONAL_ID = "OAUTH-PENDING";

export type AuthUserSnapshot = {
  userId: string;
  fullname: string;
  email: string | null;
  avatarUrl?: string | null;
  phone?: string | null;
  nationalId?: string | null;
  genderId?: number | null;
  districtId?: number | null;
  isBlocked: boolean | null;
  isNewUser?: boolean;
  hasPassword?: boolean;
  roles: string[];
  permissions: string[];
};

/** Backend sets `isNewUser` when mandatory baseline registration is unfinished. */
export function isProfileIncomplete(
  user: Pick<AuthUserSnapshot, "isNewUser">,
): boolean {
  return user.isNewUser === true;
}

export function buildAuthUserFromLogin(user: AuthUserSnapshot) {
  return {
    userId: user.userId,
    fullname: user.fullname,
    email: user.email,
    avatarUrl: user.avatarUrl ?? null,
    isBlocked: user.isBlocked,
    isNewUser: user.isNewUser ?? false,
    hasPassword: user.hasPassword ?? false,
    roles: user.roles || [],
    permissions: user.permissions || [],
    ...(user.phone !== undefined ? { phone: user.phone } : {}),
    ...(user.nationalId !== undefined ? { nationalId: user.nationalId } : {}),
    ...(user.genderId !== undefined ? { genderId: user.genderId } : {}),
    ...(user.districtId !== undefined ? { districtId: user.districtId } : {}),
  };
}

/** @deprecated Use `isProfileIncomplete` */
export function isOAuthProfileIncomplete(
  user: Pick<AuthUserSnapshot, "isNewUser">,
): boolean {
  return isProfileIncomplete(user);
}
