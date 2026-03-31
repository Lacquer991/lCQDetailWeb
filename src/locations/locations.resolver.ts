import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { LocationType } from './graphql/location.type';
import { PaginatedLocationsType } from './graphql/paginated-locations.type';
import { CreateLocationInput } from './graphql/create-location.input';
import { UpdateLocationInput } from './graphql/update-location.input';
import { LocationsService } from './locations.service';
import { PaginatedBookingsType } from '../bookings/graphql/paginated-bookings.type';
import { Booking } from '@prisma/client';
import { BookingType } from 'src/bookings/graphql/booking.type';

function toBookingType(
  booking: Booking & Record<string, unknown>,
): BookingType {
  return {
    ...booking,
    totalPrice: booking.totalPrice
      ? booking.totalPrice.toNumber()
      : booking.totalPrice !== null && booking.totalPrice !== undefined
        ? Number(booking.totalPrice)
        : null,
  } as BookingType;
}

@Resolver(() => LocationType)
export class LocationsResolver {
  constructor(private readonly locationsService: LocationsService) {}

  @Query(() => PaginatedLocationsType, {
    description: 'Получить все локации с пагинацией',
  })
  async locations(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedLocationsType> {
    const { data, total } = await this.locationsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Query(() => LocationType, { description: 'Получить локацию по ID' })
  async location(
    @Args('id', { type: () => Int, description: 'ID локации' }) id: number,
  ): Promise<LocationType> {
    return this.locationsService.findOne(id);
  }

  @Mutation(() => LocationType, { description: 'Создать новую локацию' })
  async createLocation(
    @Args('input') input: CreateLocationInput,
  ): Promise<LocationType> {
    return this.locationsService.create(input);
  }

  @Mutation(() => LocationType, { description: 'Обновить локацию' })
  async updateLocation(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateLocationInput,
  ): Promise<LocationType> {
    return this.locationsService.update(id, input);
  }

  @Mutation(() => LocationType, { description: 'Удалить локацию' })
  async removeLocation(@Args('id', { type: () => Int }) id: number) {
    return this.locationsService.remove(id);
  }

  @ResolveField(() => PaginatedBookingsType, { description: 'Записи локации' })
  async bookings(
    @Parent() location: LocationType,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedBookingsType> {
    const { data, total } = await this.locationsService.findBookingsByLocation(
      location.id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return {
      data: data.map(toBookingType),
      page,
      limit,
      total,
      totalPages,
    };
  }
}
