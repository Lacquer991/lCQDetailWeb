import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UserType } from './user.type';

@ObjectType({ description: 'Список пользователей с пагинацией' })
export class PaginatedUsersType {
  @Field(() => [UserType], { description: 'Массив пользователей' })
  data: UserType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
