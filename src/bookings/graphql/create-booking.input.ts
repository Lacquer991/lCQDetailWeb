import { InputType, Field, Int } from '@nestjs/graphql';

@InputType({ description: 'Данные для создания записи' })
export class CreateBookingInput {
  @Field({ description: 'Дата в формате YYYY-MM-DD' })
  date: string;

  @Field({ nullable: true, description: 'Время в формате HH:MM' })
  time?: string;

  @Field({ description: 'Тип автомобиля' })
  carType: string;

  @Field(() => Int, { description: 'ID услуги' })
  serviceId: number;

  @Field(() => Int, { description: 'ID локации' })
  locationId: number;

  @Field(() => Int, { description: 'ID пользователя' })
  userId: number;
}
