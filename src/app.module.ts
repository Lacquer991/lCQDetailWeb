import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { ServicesModule } from './services/services.module';
import { LocationsModule } from './locations/locations.module';
import { BookingsModule } from './bookings/bookings.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ConsultationsModule } from './consultations/consultations.module';
import { join } from 'path';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { Response } from 'express';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { CacheControlInterceptor } from './interceptors/cache-control.interceptor';
import { S3Module } from './s3/s3.module';
import { GalleryModule } from './gallery/gallery.module';
import { EtagInterceptor } from './interceptors/etag.interceptor';
import { TimeInterceptor } from './interceptors/time.interceptor';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
      ttl: 10000,
      max: 500,
    }),
    S3Module,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: false,
      introspection: true,
      csrfPrevention: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      context: ({ res }: { res: Response }) => ({ res }),
    }),
    PrismaModule,
    UsersModule,
    ServicesModule,
    LocationsModule,
    BookingsModule,
    ReviewsModule,
    ConsultationsModule,
    GalleryModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_INTERCEPTOR, useClass: CacheControlInterceptor },
    { provide: APP_INTERCEPTOR, useClass: EtagInterceptor },
    { provide: APP_INTERCEPTOR, useClass: TimeInterceptor },
  ],
})
export class AppModule {}
