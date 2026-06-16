export type AccountAccessFlow = "setup" | "recovery";

export interface SetAccountAccessPasswordPayload {
  userId: string;
  token: string;
  newPassword: string;
}

export interface SetAccountAccessPasswordResponse {
  message: string;
}
