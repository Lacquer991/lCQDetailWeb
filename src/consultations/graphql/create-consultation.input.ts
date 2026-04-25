import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для создания заявки' })
export class CreateConsultationInput {
  @Field({ description: 'Имя клиента' })
  name: string;

  @Field({ description: 'Номер телефона' })
  phone: string;
}
