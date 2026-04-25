import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для создания услуги' })
export class CreateServiceInput {
  @Field({ description: 'Название услуги' })
  title: string;

  @Field({ nullable: true, description: 'Подзаголовок' })
  subtitle?: string;

  @Field({ description: 'Цена' })
  price: string;

  @Field({ nullable: true, description: 'Старая цена' })
  oldPrice?: string;

  @Field({ nullable: true, description: 'Длительность в минутах' })
  duration?: string;
}
