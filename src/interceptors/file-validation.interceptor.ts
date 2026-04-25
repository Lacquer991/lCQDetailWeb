import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable } from 'rxjs';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png'];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

@Injectable()
export class FileValidationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{
      file?: Express.Multer.File;
    }>();

    const file = request.file;

    if (!file) {
      throw new BadRequestException('Файл не загружен');
    }

    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        `Недопустимый тип файла: ${file.mimetype}. Разрешены: ${ALLOWED_MIME_TYPES.join(', ')}`,
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException(
        `Файл слишком большой: ${(file.size / 1024 / 1024).toFixed(1)}MB. Максимум: 5MB`,
      );
    }

    return next.handle();
  }
}
