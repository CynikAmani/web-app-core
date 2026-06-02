import type { BackendErrorResponse } from "@/core/http/types/backend-error.types";

export class ApiError extends Error {
  readonly statusCode: number;
  readonly errorCode: string;
  readonly payload?: BackendErrorResponse;

  constructor(
    statusCode: number,
    errorCode: string,
    message: string,
    payload?: BackendErrorResponse,
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.payload = payload;
  }
}
