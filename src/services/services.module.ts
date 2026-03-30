import { Module } from '@nestjs/common';
import { ServicesController } from './services.controller';
import { ServicesService } from './services.service';
import { ServicesApiController } from './services-api.controller';

@Module({
  controllers: [ServicesController, ServicesApiController],
  providers: [ServicesService],
  exports: [ServicesService],
})
export class ServicesModule {}
