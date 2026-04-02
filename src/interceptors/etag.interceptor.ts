import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response, Request } from 'express';
import { createHash } from 'crypto';

@Injectable()
export class EtagInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const contextType = context.getType<string>();

    if (contextType !== 'http') {
      return next.handle();
    }

    const httpCtx = context.switchToHttp();
    const request = httpCtx.getRequest<Request>();
    const response = httpCtx.getResponse<Response>();

    if (request.method !== 'GET' || !request.url.startsWith('/api/')) {
      return next.handle();
    }

    return next.handle().pipe(
      map((data: unknown) => {
        const json = JSON.stringify(data);
        const etag = `"${createHash('md5').update(json).digest('hex')}"`;

        response.setHeader('ETag', etag);

        const ifNoneMatch = request.headers['if-none-match'];
        if (ifNoneMatch === etag) {
          response.status(304);
          return undefined;
        }

        return data;
      }),
    );
  }
}
