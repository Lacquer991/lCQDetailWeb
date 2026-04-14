import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления заявки' })
export class UpdateConsultationInput {
  @Field({ nullable: true, description: 'Имя клиента' })
  name?: string;

  @Field({ nullable: true, description: 'Номер телефона' })
  phone?: string;
}
