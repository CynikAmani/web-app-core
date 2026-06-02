/** NestJS GlobalExceptionFilter error payload contract. */
export interface BackendErrorResponse {
  statusCode: number;
  timestamp: string;
  path: string;
  message: string | string[];
  errorCode: string;
}
