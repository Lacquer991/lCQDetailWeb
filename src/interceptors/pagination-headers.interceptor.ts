import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import type { Request, Response } from 'express';

interface PaginatedResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  data: unknown;
}

function isPaginatedResponse(value: unknown): value is PaginatedResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'page' in value &&
    'totalPages' in value &&
    'limit' in value
  );
}

@Injectable()
export class PaginationHeadersInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType<string>() !== 'http') return next.handle();

    return next.handle().pipe(
      map((data: unknown) => {
        if (!isPaginatedResponse(data)) return data;

        const res = context.switchToHttp().getResponse<Response>();
        const req = context.switchToHttp().getRequest<Request>();
        const baseUrl = req.originalUrl.split('?')[0];
        const links: string[] = [];

        links.push(`<${baseUrl}?page=1&limit=${data.limit}>; rel="first"`);

        if (data.page > 1) {
          links.push(
            `<${baseUrl}?page=${data.page - 1}&limit=${data.limit}>; rel="prev"`,
          );
        }

        if (data.page < data.totalPages) {
          links.push(
            `<${baseUrl}?page=${data.page + 1}&limit=${data.limit}>; rel="next"`,
          );
        }

        links.push(
          `<${baseUrl}?page=${data.totalPages}&limit=${data.limit}>; rel="last"`,
        );

        if (links.length > 0 && !res.headersSent) {
          res.setHeader('Link', links.join(', '));
        }

        return data;
      }),
    );
  }
}
