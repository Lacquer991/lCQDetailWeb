import { Module } from '@nestjs/common';
import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';
import { LocationsApiController } from './locations-api.controller';

@Module({
  controllers: [LocationsController, LocationsApiController],
  providers: [LocationsService],
  exports: [LocationsService],
})
export class LocationsModule {}
