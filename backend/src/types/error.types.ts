import { StatusCodes } from "http-status-codes";
export interface IAppError extends Error {
  statusCode: number;
}
export class AppError extends Error implements IAppError {
  constructor(
    message: string,
    public statusCode: number,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.statusCode = statusCode;
  }
}

export class NotFoundException extends AppError {
  constructor(message?: string, statusCode: number = StatusCodes.NOT_FOUND) {
    super(message || "Resource Not found", statusCode);
  }
}

export class validationException extends AppError {
  constructor(message: string, statusCode: number = StatusCodes.CONFLICT) {
    super(message, statusCode);
  }
}
