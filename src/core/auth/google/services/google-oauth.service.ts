import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import { GOOGLE_OAUTH_SESSION_PATH } from "@/core/auth/google/config/google-oauth.config";
import type { LoginResponse } from "@/core/auth/types/auth.types";

export class GoogleOAuthService {
  async recoverSession(): Promise<LoginResponse> {
    try {
      const { data } = await api.get<LoginResponse>(GOOGLE_OAUTH_SESSION_PATH);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const googleOAuthService = new GoogleOAuthService();
