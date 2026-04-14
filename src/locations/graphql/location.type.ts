import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType({ description: 'Локация (филиал)' })
export class LocationType {
  @Field(() => Int, { description: 'Уникальный идентификатор' })
  id: number;

  @Field(() => String, { description: 'Город' })
  city: string;

  @Field(() => String, { description: 'Адрес' })
  address: string;

  @Field(() => String, { nullable: true, description: 'Телефон филиала' })
  phone: string | null;
}
