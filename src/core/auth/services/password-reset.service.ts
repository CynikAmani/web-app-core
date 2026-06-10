import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import type {
  PasswordResetConfirmPayload,
  PasswordResetMessageResponse,
  PasswordResetRequestPayload,
  PasswordResetRequestResponse,
  PasswordResetVerifyPayload,
} from "@/core/auth/types/password-reset.types";

export class PasswordResetService {
  async requestReset(
    payload: PasswordResetRequestPayload,
  ): Promise<PasswordResetRequestResponse> {
    try {
      const { data } = await api.post<PasswordResetRequestResponse>(
        "/auth/password-reset/request",
        payload,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async verifyPin(
    payload: PasswordResetVerifyPayload,
  ): Promise<PasswordResetMessageResponse> {
    try {
      const { data } = await api.post<PasswordResetMessageResponse>(
        "/auth/password-reset/verify",
        payload,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async confirmReset(
    payload: PasswordResetConfirmPayload,
  ): Promise<PasswordResetMessageResponse> {
    try {
      const { data } = await api.post<PasswordResetMessageResponse>(
        "/auth/password-reset/confirm",
        payload,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const passwordResetService = new PasswordResetService();
