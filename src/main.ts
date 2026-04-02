import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
import methodOverride from 'method-override';
import session from 'express-session';
import * as express from 'express';
import hbs = require('hbs');
import { AllExceptionsFilter } from './filters/AllExceptionsFilter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { TimeInterceptor } from './interceptors/time.interceptor';
import { EtagInterceptor } from './interceptors/etag.interceptor';
import { CacheControlInterceptor } from './interceptors/cache-control.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(express.urlencoded({ extended: true }));

  app.use(
    methodOverride((req: any) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (req.body && typeof req.body === 'object' && '_method' in req.body) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const method = req.body._method;
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        delete req.body._method;
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return method;
      }
    }),
  );

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  app.use(
    session({
      secret: 'lcq-detail-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 24 * 60 * 60 * 1000 },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Car Detail API')
    .setDescription('REST API для сервиса детейлинга')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  const reflector = app.get(Reflector);

  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  hbs.registerPartials(join(__dirname, '..', 'views', 'partials'));
  app.set('view options', { layout: 'layouts/main' });
  app.setViewEngine('hbs');
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new TimeInterceptor());
  app.useGlobalInterceptors(new CacheControlInterceptor(reflector));
  app.useGlobalInterceptors(new EtagInterceptor());

  await app.listen(3000);
}
bootstrap();
