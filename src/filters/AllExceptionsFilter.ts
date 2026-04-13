import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    if (res.headersSent) {
      return;
    }
    const hostType = host.getType<string>();

    if (hostType === 'graphql') {
      throw exception;
    }

    if (hostType !== 'http') {
      throw exception;
    }

    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    let status: number;
    let message: string | object;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message =
        typeof exceptionResponse === 'string'
          ? { message: exceptionResponse }
          : exceptionResponse;
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = { message: 'Internal server error' };
      this.logger.error('Unhandled exception:', exception);
    }

    const requestUrl = request?.url ?? '';

    if (requestUrl.startsWith('/api/')) {
      response.status(status).json({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: requestUrl,
        ...(typeof message === 'object' ? message : { message }),
      });
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (status === HttpStatus.NOT_FOUND) {
      response.status(404).render('404', {
        layout: 'layouts/main',
        title: '404 — Страница не найдена',
      });
      return;
    }

    response.status(status).render('error', {
      layout: 'layouts/main',
      title: 'Ошибка',
      statusCode: status,
      extraStyles: ['error.css'],
      message:
        typeof message === 'object' &&
        message !== null &&
        'message' in message &&
        typeof (message as { message?: unknown }).message === 'string'
          ? (message as { message: string }).message
          : 'Произошла ошибка на сервере',
    });
  }
}
