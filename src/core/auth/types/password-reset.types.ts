export interface PasswordResetRequestPayload {
  identity: string;
}

export interface PasswordResetRequestResponse {
  message: string;
  /** Normalized identity echoed back by the backend — carry through the flow. */
  identity: string;
  expiresInSeconds: number;
}

export interface PasswordResetVerifyPayload {
  identity: string;
  pin: string;
}

export interface PasswordResetConfirmPayload {
  identity: string;
  pin: string;
  newPassword: string;
}

export interface PasswordResetMessageResponse {
  message: string;
}

export type PasswordResetStep = "request" | "verify" | "confirm" | "success";

export const PASSWORD_RESET_PIN_LENGTH = 6;
