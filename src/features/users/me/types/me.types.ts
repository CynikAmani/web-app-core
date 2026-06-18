export interface MeProfile {
  userId: string;
  fullname: string;
  email: string | null;
  phone: string | null;
  nationalId: string | null;
  avatarUrl: string | null;
  genderId: number | null;
  districtId: number | null;
  isBlocked: boolean;
  genders: { genderId: number; gender: string } | null;
  districts: { id: number; districtName: string } | null;
  roles: string[];
  permissions: string[];
}

export interface UpdateProfileDto {
  fullname?: string;
  email?: string;
  phone?: string;
  nationalId?: string;
  genderId?: number;
  districtId?: number;
}

export interface ChangePasswordDto {
  newPassword: string;
  /** Required only when the account already has a password configured. */
  currentPassword?: string;
}

export interface MessageResponse {
  message: string;
}
