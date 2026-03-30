import { IsOptional, IsString, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLocationDto {
  @ApiProperty({ description: 'Название города', example: 'Москва' })
  @IsString({ message: 'Название города должен быть строкой' })
  city: string;

  @ApiProperty({ description: 'Адрес', example: 'ул. Ленина, 10' })
  @IsString({ message: 'Адрес должен быть строкой' })
  address: string;

  @ApiPropertyOptional({
    description: 'Телефон филиала',
    example: '+7 (495) 123-45-67',
    pattern: '^\\+?[0-9\\s()-]{6,20}$',
  })
  @IsOptional()
  @IsString({ message: 'Телефон должен быть строкой' })
  @Matches(/^\+?[0-9\s()-]{6,20}$/, {
    message: 'Введите корректный номер телефона',
  })
  phone?: string;
}