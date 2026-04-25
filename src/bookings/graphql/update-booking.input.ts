import { InputType, Field, Int } from '@nestjs/graphql';

@InputType({ description: 'Данные для обновления записи' })
export class UpdateBookingInput {
  @Field({ nullable: true, description: 'Дата в формате YYYY-MM-DD' })
  date?: string;

  @Field({ nullable: true, description: 'Время в формате HH:MM' })
  time?: string;

  @Field({ nullable: true, description: 'Тип автомобиля' })
  carType?: string;

  @Field(() => Int, { nullable: true, description: 'ID услуги' })
  serviceId?: number;

  @Field(() => Int, { nullable: true, description: 'ID локации' })
  locationId?: number;
}
