/**
 * 统一应用错误。所有可预期的错误都抛这个，由 server 的 errorHandler 统一转响应。
 */
export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }

  static unauthorized(message = 'unauthorized'): AppError {
    return new AppError(401, 'unauthorized', message);
  }

  static badRequest(message: string): AppError {
    return new AppError(400, 'bad_request', message);
  }

  static notFound(message: string): AppError {
    return new AppError(404, 'not_found', message);
  }

  static internal(message: string): AppError {
    return new AppError(500, 'internal_error', message);
  }
}
