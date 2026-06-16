import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "@/core/auth/store/auth.store";
import type { TokenPair } from "@/core/auth/types/auth.types";
import { parseBackendError } from "@/core/http/utils/parse-backend-error";
import { navigateTo } from "@/shared/utils/navigateTo";
import { unauthorizedHref } from "@/core/auth/config/auth.routes";

export type { BackendErrorResponse } from "@/core/http/types/backend-error.types";
export { ApiError } from "@/core/http/errors/api.error";

function requireApiBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!value) {
    throw new Error("NEXT_PUBLIC_API_URL is required.");
  }

  return value;
}

const API_BASE_URL = requireApiBaseUrl();

const SESSION_EXPIRED_REDIRECT = unauthorizedHref("session_expired");
const SESSION_EXPIRY_DEBOUNCE_MS = 1_000;

const LOGIN_PATH = "/auth/login";
const REFRESH_PATH = "/auth/refresh";
const SESSION_PATH = "/auth/session";

const DEFAULT_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
} as const;

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type QueuedRequest = {
  resolve: (accessToken: string) => void;
  reject: (error: unknown) => void;
};

let isHandlingSessionExpiry = false;
let isRefreshing = false;
let failedQueue: QueuedRequest[] = [];

function requestPath(config?: InternalAxiosRequestConfig): string | undefined {
  return config?.url?.split("?")[0];
}

function isLoginRequest(config?: InternalAxiosRequestConfig): boolean {
  return requestPath(config) === LOGIN_PATH;
}

function isRefreshRequest(config?: InternalAxiosRequestConfig): boolean {
  return requestPath(config) === REFRESH_PATH;
}

function isSessionRequest(config?: InternalAxiosRequestConfig): boolean {
  return requestPath(config) === SESSION_PATH;
}

function isAuthBypassRequest(config?: InternalAxiosRequestConfig): boolean {
  return (
    isLoginRequest(config) ||
    isRefreshRequest(config) ||
    isSessionRequest(config)
  );
}

function isUnauthorized(error: AxiosError): boolean {
  return error.response?.status === 401;
}

function setAuthorizationHeader(
  config: InternalAxiosRequestConfig,
  accessToken: string,
): void {
  if (config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
}

function processQueue(error: unknown | null, accessToken: string | null): void {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error || !accessToken) {
      reject(error ?? parseBackendError(new Error("Token refresh failed")));
      return;
    }

    resolve(accessToken);
  });

  failedQueue = [];
}

function handleUnauthorizedSession(): void {
  useAuthStore.getState().clearAuth();

  if (isHandlingSessionExpiry) return;

  isHandlingSessionExpiry = true;
  navigateTo(SESSION_EXPIRED_REDIRECT);

  window.setTimeout(() => {
    isHandlingSessionExpiry = false;
  }, SESSION_EXPIRY_DEBOUNCE_MS);
}

function enqueueFailedRequest(
  config: RetryableRequestConfig,
): Promise<unknown> {
  return new Promise((resolve, reject) => {
    failedQueue.push({
      resolve: (accessToken) => {
        setAuthorizationHeader(config, accessToken);
        resolve(api(config));
      },
      reject,
    });
  });
}

async function refreshAccessToken(): Promise<string> {
  const { refreshToken, user } = useAuthStore.getState();
  const userId = user?.userId;

  if (!refreshToken || !userId) {
    throw parseBackendError(new Error("Missing refresh credentials"));
  }

  try {
    const { data } = await refreshClient.post<TokenPair>(REFRESH_PATH, {
      userId,
      refreshToken,
    });

    useAuthStore.getState().setTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return data.accessToken;
  } catch (error) {
    throw parseBackendError(error);
  }
}

const refreshClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { ...DEFAULT_HEADERS },
  withCredentials: true,
});

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { ...DEFAULT_HEADERS },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const { accessToken } = useAuthStore.getState();

    if (accessToken) {
      setAuthorizationHeader(config, accessToken);
    }

    return config;
  },
  (error) => Promise.reject(parseBackendError(error)),
);

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (!isUnauthorized(error)) {
      return Promise.reject(parseBackendError(error));
    }

    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (!originalRequest) {
      useAuthStore.getState().clearAuth();
      return Promise.reject(parseBackendError(error));
    }

    if (isAuthBypassRequest(originalRequest)) {
      return Promise.reject(parseBackendError(error));
    }

    if (originalRequest._retry) {
      handleUnauthorizedSession();
      return Promise.reject(parseBackendError(error));
    }

    if (isRefreshing) {
      return enqueueFailedRequest(originalRequest);
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const accessToken = await refreshAccessToken();
      processQueue(null, accessToken);
      setAuthorizationHeader(originalRequest, accessToken);
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      handleUnauthorizedSession();
      return Promise.reject(parseBackendError(refreshError));
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
