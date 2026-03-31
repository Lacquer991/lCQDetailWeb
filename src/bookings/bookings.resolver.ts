import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Booking } from '@prisma/client';
import { BookingType } from './graphql/booking.type';
import { PaginatedBookingsType } from './graphql/paginated-bookings.type';
import { CreateBookingInput } from './graphql/create-booking.input';
import { UpdateBookingInput } from './graphql/update-booking.input';
import { BookingsService } from './bookings.service';
import { ServicesService } from '../services/services.service';
import { LocationsService } from '../locations/locations.service';
import { UsersService } from '../users/users.service';
import { ServiceType } from '../services/graphql/service.type';
import { LocationType } from '../locations/graphql/location.type';
import { UserType } from '../users/graphql/user.type';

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

@Resolver(() => BookingType)
export class BookingsResolver {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly servicesService: ServicesService,
    private readonly locationsService: LocationsService,
    private readonly usersService: UsersService,
  ) {}

  @Query(() => PaginatedBookingsType, {
    description: 'Получить все записи с пагинацией',
  })
  async bookings(
    @Args('page', {
      type: () => Int,
      defaultValue: 1,
      description: 'Номер страницы',
    })
    page: number,
    @Args('limit', {
      type: () => Int,
      defaultValue: 10,
      description: 'Записей на странице',
    })
    limit: number,
  ): Promise<PaginatedBookingsType> {
    const { data, total } = await this.bookingsService.findAllPaginated(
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

  @Query(() => BookingType, { description: 'Получить запись по ID' })
  async booking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
  ): Promise<BookingType> {
    const result = await this.bookingsService.findOne(id);
    return toBookingType(result);
  }

  @Query(() => PaginatedBookingsType, {
    description: 'Получить записи пользователя',
  })
  async bookingsByUser(
    @Args('userId', { type: () => Int, description: 'ID пользователя' })
    userId: number,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedBookingsType> {
    const { data, total } = await this.bookingsService.findByUserPaginated(
      userId,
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

  @Mutation(() => BookingType, { description: 'Создать новую запись' })
  async createBooking(
    @Args('input') input: CreateBookingInput,
  ): Promise<BookingType> {
    const result = await this.bookingsService.create({
      date: input.date,
      time: input.time,
      carType: input.carType,
      serviceId: input.serviceId,
      locationId: input.locationId,
      userId: input.userId,
    });
    return toBookingType(result);
  }

  @Mutation(() => BookingType, { description: 'Обновить запись' })
  async updateBooking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
    @Args('input') input: UpdateBookingInput,
  ): Promise<BookingType> {
    const result = await this.bookingsService.update(id, input);
    return toBookingType(result);
  }

  @Mutation(() => BookingType, { description: 'Подтвердить запись' })
  async confirmBooking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
  ): Promise<BookingType> {
    const result = await this.bookingsService.updateStatus(id, 'CONFIRMED');
    return toBookingType(result);
  }

  @Mutation(() => BookingType, { description: 'Завершить запись' })
  async completeBooking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
  ): Promise<BookingType> {
    const result = await this.bookingsService.updateStatus(id, 'COMPLETED');
    return toBookingType(result);
  }

  @Mutation(() => BookingType, { description: 'Отменить запись' })
  async cancelBooking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
  ): Promise<BookingType> {
    const result = await this.bookingsService.updateStatus(id, 'CANCELLED');
    return toBookingType(result);
  }

  @Mutation(() => BookingType, { description: 'Удалить запись' })
  async removeBooking(
    @Args('id', { type: () => Int, description: 'ID записи' }) id: number,
  ): Promise<BookingType> {
    const result = await this.bookingsService.remove(id);
    return toBookingType(result);
  }

  @ResolveField(() => ServiceType, { description: 'Услуга записи' })
  async service(@Parent() booking: BookingType): Promise<ServiceType> {
    return this.servicesService.findOne(
      booking.serviceId,
    ) as Promise<ServiceType>;
  }

  @ResolveField(() => LocationType, { description: 'Локация записи' })
  async location(@Parent() booking: BookingType): Promise<LocationType> {
    return this.locationsService.findOne(
      booking.locationId,
    ) as Promise<LocationType>;
  }

  @ResolveField(() => UserType, { description: 'Пользователь записи' })
  async user(@Parent() booking: BookingType): Promise<UserType> {
    return this.usersService.findOnePublic(booking.userId) as Promise<UserType>;
  }
}
