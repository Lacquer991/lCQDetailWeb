import { ObjectType, Field, Int } from '@nestjs/graphql';
import { ConsultationType } from './consultation.type';

@ObjectType({ description: 'Список заявок с пагинацией' })
export class PaginatedConsultationsType {
  @Field(() => [ConsultationType], { description: 'Массив заявок' })
  data: ConsultationType[];

  @Field(() => Int, { description: 'Текущая страница' })
  page: number;

  @Field(() => Int, { description: 'Записей на странице' })
  limit: number;

  @Field(() => Int, { description: 'Общее количество' })
  total: number;

  @Field(() => Int, { description: 'Общее количество страниц' })
  totalPages: number;
}
