import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';
import methodOverride from 'method-override';
import session from 'express-session';
import * as express from 'express';
import hbs = require('hbs');
import { NotFoundFilter } from './filters/not-found.filter';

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

  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  hbs.registerPartials(join(__dirname, '..', 'views', 'partials'));
  app.set('view options', { layout: 'layouts/main' });
  app.setViewEngine('hbs');
  app.useGlobalFilters(new NotFoundFilter());

  await app.listen(3000);
}
bootstrap();
