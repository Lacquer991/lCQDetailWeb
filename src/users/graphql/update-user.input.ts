import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления пользователя' })
export class UpdateUserInput {
  @Field({ nullable: true, description: 'Email' })
  email?: string;

  @Field({ nullable: true, description: 'Телефон' })
  phone?: string;

  @Field({ nullable: true, description: 'Пароль' })
  password?: string;
}
