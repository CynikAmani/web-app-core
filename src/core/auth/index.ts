// Components
export { AuthShell } from "./components/AuthShell";
export { AuthCardWrapper } from "./components/AuthCardWrapper";
export { SignInForm } from "./components/SignInForm";
export { SignUpForm } from "./components/SignUpForm";
export { AuthStoreHydrator } from "./components/AuthStoreHydrator";
export { AuthGuard } from "./guards/AuthGuard";
export { AccountSetupGuard } from "./guards/AccountSetupGuard";
export { AuthSessionFallback } from "./guards/AuthSessionFallback";
export { PermissionGuard } from "./components/PermissionGuard";
export { AccessFallbackView } from "./components/AccessFallbackView";
export { UnauthorizedView } from "./components/UnauthorizedView";
export { PasswordResetWizard } from "./components/password-reset/PasswordResetWizard";
export { AccountAccessPasswordForm } from "./components/account-access/AccountAccessPasswordForm";
export {
  GoogleCallbackHandler,
  ContinueWithGoogleButton,
  googleOAuthService,
  useGoogleOAuthCallback,
  AccountSetupWizard,
  useAccountSetupWizard,
  AUTH_CALLBACK_PATH,
  AUTH_LOGIN_PATH,
  OAUTH_ACCOUNT_SETUP_PATH,
  buildGoogleOAuthStartUrl,
  authLoginHref,
  isOAuthProfileIncomplete,
} from "./google";
export {
  isProfileIncomplete,
  OAUTH_PENDING_NATIONAL_ID,
} from "./utils/profile-completion.util";

// Hooks
export { useAuthMutation } from "./hooks/useAuthMutation";
export { useAuthSession } from "./hooks/useAuthSession";
export { useAuthUser } from "./hooks/useAuthUser";
export { useRBAC } from "./hooks/useRBAC";
export {
  usePasswordValidation,
  getPasswordStrengthTier,
  getPasswordBarColor,
} from "./hooks/usePasswordValidation";
export type {
  PasswordRule,
  PasswordStrengthTier,
  PasswordValidationResult,
} from "./hooks/usePasswordValidation";

// Permissions & roles
export { ROLES, ALL_USERS } from "./permissions/roles.config";
export type { Role } from "./permissions/roles.config";

// Store
export { useAuthStore } from "./store/auth.store";
export type { AuthState } from "./store/auth.store";

// Hooks (password reset)
export { usePasswordResetWizard } from "./hooks/usePasswordResetWizard";
export type { PasswordResetWizardApi } from "./hooks/usePasswordResetWizard";
export { useAccountAccessPasswordForm } from "./hooks/useAccountAccessPasswordForm";

// Services
export { authService } from "./services/auth.service";
export { passwordResetService } from "./services/password-reset.service";
export { accountAccessService } from "./services/account-access.service";
export { RBACService } from "./services/rbac.service";
export { AuthUserService } from "./services/authUser.service";

// Types
export type {
  AuthUser,
  TokenPair,
  LoginResponse,
  SigninPayload,
  SignupPayload,
  SignUpFormState,
  SignUpStep,
} from "./types/auth.types";
export { SIGN_UP_INITIAL_STATE } from "./types/auth.types";
export type {
  PasswordResetRequestPayload,
  PasswordResetRequestResponse,
  PasswordResetVerifyPayload,
  PasswordResetConfirmPayload,
  PasswordResetMessageResponse,
  PasswordResetStep,
} from "./types/password-reset.types";
export { PASSWORD_RESET_PIN_LENGTH } from "./types/password-reset.types";
export type {
  AccountAccessFlow,
  SetAccountAccessPasswordPayload,
  SetAccountAccessPasswordResponse,
} from "./types/account-access.types";
