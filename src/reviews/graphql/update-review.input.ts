import { InputType, Field, Int } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления отзыва' })
export class UpdateReviewInput {
  @Field({ nullable: true, description: 'Имя автора' })
  author?: string;

  @Field({ nullable: true, description: 'Текст отзыва' })
  text?: string;

  @Field(() => Int, { nullable: true, description: 'Оценка от 1 до 5' })
  rating?: number;

  @Field(() => Int, { nullable: true, description: 'ID услуги' })
  serviceId?: number;
}
