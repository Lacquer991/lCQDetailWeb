import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RENDER_METADATA } from '@nestjs/common/constants';
import type { Request, Response } from 'express';
import { Observable, map } from 'rxjs';
import { GqlExecutionContext } from '@nestjs/graphql';

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

@Injectable()
export class TimeInterceptor implements NestInterceptor {
  private readonly logger = new Logger(TimeInterceptor.name);

  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const start = Date.now();
    const type = context.getType<string>();

    if (type === 'graphql') {
      const gqlCtx = GqlExecutionContext.create(context);
      const gqlContext = gqlCtx.getContext<{ res?: Response }>();

      return next.handle().pipe(
        map((data) => {
          const elapsedMs = Date.now() - start;
          if (gqlContext.res && !gqlContext.res.headersSent) {
            gqlContext.res.setHeader('X-Elapsed-Time', String(elapsedMs));
          }
          // eslint-disable-next-line @typescript-eslint/no-unsafe-return
          return data;
        }),
      );
    }

    if (type !== 'http') return next.handle();

    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    const renderTemplate = this.reflector.get<string>(
      RENDER_METADATA,
      context.getHandler(),
    );
    const isRenderRoute = Boolean(renderTemplate);

    return next.handle().pipe(
      map((data: unknown) => {
        const elapsedMs = Date.now() - start;

        if (!res.headersSent) {
          res.setHeader('X-Elapsed-Time', String(elapsedMs));
        }

        this.logger.log(`${req.method} ${req.originalUrl} ${elapsedMs}ms`);

        if (isRenderRoute) {
          const model = isPlainObject(data) ? data : {};
          return { ...model, serverTime: elapsedMs };
        }

        return data;
      }),
    );
  }
}
