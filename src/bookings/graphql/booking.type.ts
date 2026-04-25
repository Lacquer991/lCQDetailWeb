import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType({ description: 'Запись на услугу' })
export class BookingType {
  @Field(() => Int, { description: 'Уникальный идентификатор записи' })
  id: number;

  @Field({ description: 'Дата и время записи' })
  date: Date;

  @Field({ description: 'Тип автомобиля' })
  carType: string;

  @Field({ description: 'Статус записи' })
  status: string;

  @Field(() => Float, { nullable: true, description: 'Итоговая стоимость' })
  totalPrice: number | null;

  @Field(() => Int, { description: 'ID пользователя' })
  userId: number;

  @Field(() => Int, { description: 'ID услуги' })
  serviceId: number;

  @Field(() => Int, { description: 'ID локации' })
  locationId: number;

  @Field({ description: 'Дата создания' })
  createdAt: Date;
}
