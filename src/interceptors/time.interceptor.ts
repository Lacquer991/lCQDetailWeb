import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { Response } from 'express';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class TimeInterceptor implements NestInterceptor {
  private readonly logger = new Logger(TimeInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const start = Date.now();
    const contextType = context.getType<string>();

    if (contextType === 'graphql') {
      return next.handle().pipe(
        tap(() => {
          const elapsed = Date.now() - start;
          const gqlCtx = GqlExecutionContext.create(context);
          const info = gqlCtx.getInfo<{ fieldName: string }>();
          this.logger.log(`GraphQL [${info.fieldName}] ${elapsed}ms`);

          const gqlContext = gqlCtx.getContext<{ res?: Response }>();
          if (gqlContext.res) {
            gqlContext.res.setHeader('X-Elapsed-Time', `${elapsed}ms`);
          }
        }),
      );
    }

    const httpCtx = context.switchToHttp();
    const response = httpCtx.getResponse<Response>();
    const request = httpCtx.getRequest<{ method: string; url: string }>();

    return next.handle().pipe(
      map((data: unknown) => {
        const elapsed = Date.now() - start;
        this.logger.log(`${request.method} ${request.url} ${elapsed}ms`);

        response.setHeader('X-Elapsed-Time', `${elapsed}ms`);

        if (data && typeof data === 'object' && 'title' in data) {
          return {
            ...(data as Record<string, unknown>),
            serverTime: `${elapsed}ms`,
          };
        }

        return data;
      }),
    );
  }
}
