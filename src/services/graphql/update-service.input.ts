import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления услуги' })
export class UpdateServiceInput {
  @Field({ nullable: true, description: 'Название услуги' })
  title?: string;

  @Field({ nullable: true, description: 'Подзаголовок' })
  subtitle?: string;

  @Field({ nullable: true, description: 'Цена' })
  price?: string;

  @Field({ nullable: true, description: 'Старая цена' })
  oldPrice?: string;

  @Field({ nullable: true, description: 'Длительность в минутах' })
  duration?: string;
}
