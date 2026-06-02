import axios, { AxiosError } from "axios";
import { ApiError } from "@/core/http/errors/api.error";
import type { BackendErrorResponse } from "@/core/http/types/backend-error.types";
import { formatBackendMessage } from "@/core/http/utils/format-backend-message";

function isBackendErrorResponse(data: unknown): data is BackendErrorResponse {
  if (typeof data !== "object" || data === null) return false;
  const record = data as Record<string, unknown>;
  return (
    typeof record.statusCode === "number" &&
    typeof record.errorCode === "string" &&
    (typeof record.message === "string" || Array.isArray(record.message))
  );
}

export function parseBackendError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    return parseAxiosError(error);
  }

  if (error instanceof Error) {
    return new ApiError(0, "ERR_UNKNOWN", error.message);
  }

  return new ApiError(0, "ERR_UNKNOWN", "An unexpected error occurred");
}

function parseAxiosError(error: AxiosError): ApiError {
  const status = error.response?.status ?? 0;
  const data = error.response?.data;

  if (isBackendErrorResponse(data)) {
    return new ApiError(
      data.statusCode,
      data.errorCode,
      formatBackendMessage(data.message) || error.message,
      data,
    );
  }

  if (typeof data === "object" && data !== null && "message" in data) {
    const message = (data as { message?: string | string[] }).message;
    if (message) {
      return new ApiError(status, "ERR_HTTP", formatBackendMessage(message));
    }
  }

  if (error.code === "ERR_NETWORK") {
    return new ApiError(0, "ERR_NETWORK", "Network error. Please try again.");
  }

  return new ApiError(
    status,
    "ERR_HTTP",
    error.message || "Request failed",
  );
}
