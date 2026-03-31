import { ObjectType, Field, Int } from '@nestjs/graphql';
import { ServiceType } from './service.type';

@ObjectType({ description: 'Список услуг с пагинацией' })
export class PaginatedServicesType {
  @Field(() => [ServiceType], { description: 'Массив услуг' })
  data: ServiceType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
