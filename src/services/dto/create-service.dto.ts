import { IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({
    description: 'Название услуги',
    example: 'Комплексная мойка',
    minLength: 2,
  })
  @MinLength(2, { message: 'Название должно быть не короче 2 символов' })
  title: string;

  @ApiPropertyOptional({
    description: 'Подзаголовок услуги',
    example: 'Включает салон и кузов',
  })
  @IsOptional()
  subtitle?: string;

  @ApiProperty({ description: 'Цена', example: '1 500 ₽' })
  @IsString()
  @Matches(/^[0-9\s\-–—₽.,]+$/, {
    message: 'Цена должна быть в корректном формате',
  })
  price: string;

  @ApiPropertyOptional({
    description: 'Старая цена (для скидки)',
    example: '2 000 ₽',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9\s\-–—₽.,]+$/, {
    message: 'Цена должна быть в корректном формате',
  })
  oldPrice?: string;

  @ApiPropertyOptional({ description: 'Длительность в минутах', example: '60' })
  @IsOptional()
  @IsString()
  @Matches(/^\d+$/, {
    message: 'Длительность должна быть целым числом',
  })
  duration?: string;
}
