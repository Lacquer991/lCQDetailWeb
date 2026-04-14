import { IsOptional, IsString, Matches } from 'class-validator';

export class CreateLocationDto {
  @IsString({ message: 'Название города должен быть строкой' })
  city: string;

  @IsString({ message: 'Адрес должен быть строкой' })
  address: string;

  @IsOptional()
  @IsString({ message: 'Телефон должен быть строкой' })
  @Matches(/^\+?[0-9\s()-]{6,20}$/, {
    message: 'Введите корректный номер телефона',
  })
  phone?: string;
}
