import { InputType, Field, Int } from '@nestjs/graphql';

@InputType({ description: 'Данные для создания отзыва' })
export class CreateReviewInput {
  @Field({ description: 'Имя автора' })
  author: string;

  @Field({ description: 'Текст отзыва' })
  text: string;

  @Field(() => Int, { description: 'Оценка от 1 до 5' })
  rating: number;

  @Field(() => Int, { description: 'ID услуги' })
  serviceId: number;

  @Field(() => Int, { nullable: true, description: 'ID пользователя' })
  userId?: number;
}
