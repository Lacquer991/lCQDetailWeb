import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType({ description: 'Услуга' })
export class ServiceType {
  @Field(() => Int, { description: 'Уникальный идентификатор' })
  id: number;

  @Field(() => String, { description: 'Название услуги' })
  title: string;

  @Field(() => String, { nullable: true, description: 'Подзаголовок' })
  subtitle: string | null;

  @Field(() => String, { description: 'Цена' })
  price: string;

  @Field(() => String, { nullable: true, description: 'Старая цена' })
  oldPrice: string | null;

  @Field(() => String, {
    nullable: true,
    description: 'Длительность в минутах',
  })
  duration: string | null;
}
