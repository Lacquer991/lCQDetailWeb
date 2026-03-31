import { ObjectType, Field, Int } from '@nestjs/graphql';
import { ReviewType } from './review.type';

@ObjectType({ description: 'Список отзывов с пагинацией' })
export class PaginatedReviewsType {
  @Field(() => [ReviewType], { description: 'Массив отзывов' })
  data: ReviewType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
