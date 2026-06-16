import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import type {
  SetAccountAccessPasswordPayload,
  SetAccountAccessPasswordResponse,
} from "@/core/auth/types/account-access.types";

const SET_PASSWORD_PATH = "/auth/account-access/set-password";

export class AccountAccessService {
  async setPassword(
    payload: SetAccountAccessPasswordPayload,
  ): Promise<SetAccountAccessPasswordResponse> {
    try {
      const { data } = await api.post<SetAccountAccessPasswordResponse>(
        SET_PASSWORD_PATH,
        payload,
      );
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const accountAccessService = new AccountAccessService();
