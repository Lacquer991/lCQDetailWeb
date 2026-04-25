import { Module } from '@nestjs/common';
import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';
import { LocationsApiController } from './locations-api.controller';
import { LocationsResolver } from './locations.resolver';

@Module({
  controllers: [LocationsController, LocationsApiController],
  providers: [LocationsService, LocationsResolver],
  exports: [LocationsService],
})
export class LocationsModule {}
