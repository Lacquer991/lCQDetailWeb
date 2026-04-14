import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для создания локации' })
export class CreateLocationInput {
  @Field({ description: 'Город' })
  city: string;

  @Field({ description: 'Адрес' })
  address: string;

  @Field({ nullable: true, description: 'Телефон' })
  phone?: string;
}
