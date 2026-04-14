import { ObjectType, Field, Int } from '@nestjs/graphql';
import { LocationType } from './location.type';

@ObjectType({ description: 'Список локаций с пагинацией' })
export class PaginatedLocationsType {
  @Field(() => [LocationType], { description: 'Массив локаций' })
  data: LocationType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
