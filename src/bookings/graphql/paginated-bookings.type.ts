import { ObjectType, Field, Int } from '@nestjs/graphql';
import { BookingType } from './booking.type';

@ObjectType({ description: 'Список записей с пагинацией' })
export class PaginatedBookingsType {
  @Field(() => [BookingType], { description: 'Массив записей' })
  data: BookingType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество записей' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
