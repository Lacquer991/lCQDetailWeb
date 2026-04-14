import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { ServicesModule } from '../services/services.module';
import { LocationsModule } from '../locations/locations.module';
import { BookingsApiController } from './bookings-api.controller';

@Module({
  imports: [ServicesModule, LocationsModule],
  controllers: [BookingsController, BookingsApiController],
  providers: [BookingsService],
  exports: [BookingsService],
})
export class BookingsModule {}
