import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Response } from 'express';
import { Observable } from 'rxjs';
import { CACHE_CONTROL_KEY } from '../decorators/cache-control.decorator';

@Injectable()
export class CacheControlInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType<string>() !== 'http') return next.handle();

    const cacheControl = this.reflector.getAllAndOverride<string>(
      CACHE_CONTROL_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (cacheControl) {
      const res = context.switchToHttp().getResponse<Response>();
      if (!res.headersSent) {
        res.setHeader('Cache-Control', cacheControl);
      }
    }

    return next.handle();
  }
}
