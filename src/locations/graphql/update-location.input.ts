import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления локации' })
export class UpdateLocationInput {
  @Field({ nullable: true, description: 'Город' })
  city?: string;

  @Field({ nullable: true, description: 'Адрес' })
  address?: string;

  @Field({ nullable: true, description: 'Телефон' })
  phone?: string;
}
