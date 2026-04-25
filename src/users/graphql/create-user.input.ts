import { InputType, Field } from '@nestjs/graphql';

@InputType({ description: 'Данные для регистрации пользователя' })
export class CreateUserInput {
  @Field({ description: 'Email' })
  email: string;

  @Field({ nullable: true, description: 'Телефон' })
  phone?: string;

  @Field({ description: 'Пароль (минимум 6 символов)' })
  password: string;
}
