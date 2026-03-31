import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { UserType } from './graphql/user.type';
import { PaginatedUsersType } from './graphql/paginated-users.type';
import { CreateUserInput } from './graphql/create-user.input';
import { UpdateUserInput } from './graphql/update-user.input';
import { UsersService } from './users.service';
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

@Resolver(() => UserType)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => PaginatedUsersType, {
    description: 'Получить всех пользователей',
  })
  async users(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedUsersType> {
    const { data, total } = await this.usersService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Query(() => UserType, { description: 'Получить пользователя по ID' })
  async user(
    @Args('id', { type: () => Int, description: 'ID пользователя' }) id: number,
  ): Promise<UserType> {
    return this.usersService.findOnePublic(id);
  }

  @Mutation(() => UserType, { description: 'Зарегистрировать пользователя' })
  async registerUser(@Args('input') input: CreateUserInput): Promise<UserType> {
    return this.usersService.create(input);
  }

  @Mutation(() => UserType, { description: 'Обновить данные пользователя' })
  async updateUser(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateUserInput,
  ): Promise<UserType> {
    return this.usersService.update(id, input);
  }

  @Mutation(() => UserType, { description: 'Удалить пользователя' })
  async removeUser(@Args('id', { type: () => Int }) id: number) {
    return this.usersService.remove(id);
  }

  @ResolveField(() => PaginatedBookingsType, {
    description: 'Записи пользователя',
  })
  async bookings(
    @Parent() user: UserType,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedBookingsType> {
    const { data, total } = await this.usersService.findBookingsByUser(
      user.id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data: data.map(toBookingType), page, limit, total, totalPages };
  }

  @ResolveField(() => PaginatedReviewsType, {
    description: 'Отзывы пользователя',
  })
  async reviews(
    @Parent() user: UserType,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedReviewsType> {
    const { data, total } = await this.usersService.findReviewsByUser(
      user.id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }
}
