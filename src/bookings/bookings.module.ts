import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { ServicesModule } from '../services/services.module';
import { LocationsModule } from '../locations/locations.module';
import { BookingsApiController } from './bookings-api.controller';
import { BookingsResolver } from './bookings.resolver';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [ServicesModule, LocationsModule, UsersModule],
  controllers: [BookingsController, BookingsApiController],
  providers: [BookingsService, BookingsResolver],
  exports: [BookingsService],
})
export class BookingsModule {}
