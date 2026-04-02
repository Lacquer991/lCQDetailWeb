import { Module } from '@nestjs/common';
import { ServicesController } from './services.controller';
import { ServicesService } from './services.service';
import { ServicesApiController } from './services-api.controller';
import { ServicesResolver } from './services.resolver';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  controllers: [ServicesController, ServicesApiController],
  providers: [ServicesService, ServicesResolver],
  exports: [ServicesService],
  imports: [
    CacheModule.register({
      ttl: 5000,
      max: 100,
    }),
  ],
})
export class ServicesModule {}
