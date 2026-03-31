import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType({ description: 'Отзыв' })
export class ReviewType {
  @Field(() => Int, { description: 'Уникальный идентификатор' })
  id: number;

  @Field({ description: 'Имя автора' })
  author: string;

  @Field({ description: 'Текст отзыва' })
  text: string;

  @Field(() => Int, { description: 'Оценка от 1 до 5' })
  rating: number;

  @Field(() => Int, { nullable: true, description: 'ID услуги' })
  serviceId: number | null;

  @Field(() => Int, { nullable: true, description: 'ID пользователя' })
  userId: number | null;

  @Field({ description: 'Дата создания' })
  createdAt: Date;
}
