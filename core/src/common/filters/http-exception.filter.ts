import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * Global HTTP exception filter
 * Catches all HTTP exceptions and returns standardized error responses
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const error =
      typeof exceptionResponse === 'string'
        ? { message: exceptionResponse }
        : exceptionResponse;

    this.logger.warn(
      `HTTP Exception: ${status} - ${request.method} ${request.url}`,
      {
        error,
      },
    );

    response.status(status).json({
      success: false,
      error: {
        message: error['message'] || 'An error occurred',
        statusCode: status,
        details: error['details'] || null,
        timestamp: new Date().toISOString(),
        path: request.url,
      },
    });
  }
}
