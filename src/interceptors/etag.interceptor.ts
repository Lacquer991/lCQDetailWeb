import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { createHash } from 'crypto';
import { EMPTY, Observable, mergeMap, of } from 'rxjs';

@Injectable()
export class EtagInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType<string>() !== 'http') return next.handle();

    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    if (req.method !== 'GET') return next.handle();
    if (!req.path.startsWith('/api/')) return next.handle();
    if (req.path.startsWith('/api/docs')) return next.handle();

    return next.handle().pipe(
      mergeMap((data: unknown) => {
        if (data === undefined) return of(data);

        const body = typeof data === 'string' ? data : JSON.stringify(data);
        const etag = `"${createHash('sha1').update(body).digest('hex')}"`;

        if (!res.headersSent) res.setHeader('ETag', etag);

        const inm = req.headers['if-none-match'];
        if (inm === etag) {
          if (!res.headersSent) res.status(304);
          res.end();
          return EMPTY;
        }

        return of(data);
      }),
    );
  }
}
