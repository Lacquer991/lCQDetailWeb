import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { ServiceType } from './graphql/service.type';
import { PaginatedServicesType } from './graphql/paginated-services.type';
import { CreateServiceInput } from './graphql/create-service.input';
import { UpdateServiceInput } from './graphql/update-service.input';
import { ServicesService } from './services.service';
import { PaginatedBookingsType } from '../bookings/graphql/paginated-bookings.type';
import { PaginatedReviewsType } from '../reviews/graphql/paginated-reviews.type';
import { Booking } from '@prisma/client';
import { BookingType } from '../bookings/graphql/booking.type';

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

@Resolver(() => ServiceType)
export class ServicesResolver {
  constructor(private readonly servicesService: ServicesService) {}

  @Query(() => PaginatedServicesType, {
    description: 'Получить все услуги с пагинацией',
  })
  async services(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedServicesType> {
    const { data, total } = await this.servicesService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Query(() => ServiceType, { description: 'Получить услугу по ID' })
  async service(
    @Args('id', { type: () => Int, description: 'ID услуги' }) id: number,
  ): Promise<ServiceType> {
    return this.servicesService.findOne(id);
  }

  @Mutation(() => ServiceType, { description: 'Создать новую услугу' })
  async createService(
    @Args('input') input: CreateServiceInput,
  ): Promise<ServiceType> {
    return this.servicesService.create(input);
  }

  @Mutation(() => ServiceType, { description: 'Обновить услугу' })
  async updateService(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateServiceInput,
  ): Promise<ServiceType> {
    return this.servicesService.update(id, input);
  }

  @Mutation(() => ServiceType, { description: 'Удалить услугу' })
  async removeService(@Args('id', { type: () => Int }) id: number) {
    return this.servicesService.remove(id);
  }

  @ResolveField(() => PaginatedReviewsType, { description: 'Отзывы услуги' })
  async reviews(
    @Parent() service: ServiceType,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedReviewsType> {
    const { data, total } = await this.servicesService.findReviewsByService(
      service.id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @ResolveField(() => PaginatedBookingsType, { description: 'Записи услуги' })
  async bookings(
    @Parent() service: ServiceType,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedBookingsType> {
    const { data, total } = await this.servicesService.findBookingsByService(
      service.id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data: data.map(toBookingType), page, limit, total, totalPages };
  }
}
