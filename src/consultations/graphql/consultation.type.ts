import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType({ description: 'Заявка на консультацию' })
export class ConsultationType {
  @Field(() => Int, { description: 'Уникальный идентификатор' })
  id: number;

  @Field({ description: 'Имя клиента' })
  name: string;

  @Field({ description: 'Номер телефона' })
  phone: string;

  @Field({ description: 'Дата создания' })
  createdAt: Date;
}