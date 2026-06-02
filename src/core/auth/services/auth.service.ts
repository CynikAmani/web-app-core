import api from "@/core/http/axios-instance";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import type {
  LoginResponse,
  SigninPayload,
  SignupPayload,
} from "@/core/auth/types/auth.types";

export class AuthService {
  async signin(payload: SigninPayload): Promise<LoginResponse> {
    try {
      const { data } = await api.post<LoginResponse>("/auth/login", {
        identity: payload.identity,
        password: payload.password,
      });
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async signup(payload: SignupPayload): Promise<LoginResponse> {
    try {
      const { data } = await api.post<LoginResponse>("/auth/signup", payload);
      return data;
    } catch (error) {
      throw parseBackendError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      throw parseBackendError(error);
    }
  }
}

export const authService = new AuthService();
