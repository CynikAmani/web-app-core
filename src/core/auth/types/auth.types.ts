export interface AuthUser {
  userId: string;
  fullname: string;
  email: string | null;
  avatarUrl: string | null;
  nationalId?: string | null;
  phone?: string | null;
  genderId?: number | null;
  districtId?: number | null;
  isBlocked: boolean | null;
  /** Set by backend when mandatory baseline registration is unfinished. */
  isNewUser?: boolean;
  /** Whether the account has a local password (false for OAuth-only users). */
  hasPassword?: boolean;
  roles: string[];
  permissions: string[];
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends TokenPair {
  user: AuthUser;
}

export interface SigninPayload {
  identity: string;
  password: string;
}

export interface SignupPayload {
  userId: string;
  fullname: string;
  email: string;
  password: string;
  genderId: number;
  districtId: number;
  nationalId: string;
  phone: string;
}

export interface SignUpFormState {
  fullName: string;
  genderId: string;
  districtId: string;
  nationalId: string;
  phone: string;
  email: string;
  username: string;
  password: string;
  useEmailAsUsername: boolean;
}

export type SignUpStep = 1 | 2 | 3;

export const SIGN_UP_INITIAL_STATE: SignUpFormState = {
  fullName: "",
  genderId: "",
  districtId: "",
  nationalId: "",
  phone: "",
  email: "",
  username: "",
  password: "",
  useEmailAsUsername: false,
};
