import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType({ description: 'Пользователь' })
export class UserType {
  @Field(() => Int, { description: 'Уникальный идентификатор' })
  id: number;

  @Field({ description: 'Email' })
  email: string;

  @Field(() => String, { nullable: true, description: 'Телефон' })
  phone: string | null;

  @Field({ description: 'Дата регистрации' })
  createdAt: Date;
}
