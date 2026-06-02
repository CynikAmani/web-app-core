import { parseBackendError } from "@/core/http/utils/parse-backend-error";

/**
 * Wraps an HTTP operation with try/catch and normalizes failures to ApiError.
 * Use in service methods when you need a single shared pattern for new endpoints.
 */
export async function executeRequest<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    throw parseBackendError(error);
  }
}
