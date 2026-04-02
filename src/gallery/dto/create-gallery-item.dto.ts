import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGalleryItemDto {
  @ApiProperty({ description: 'Марка/модель автомобиля', example: 'BMW X5' })
  @IsString()
  carModel: string;

  @ApiPropertyOptional({ description: 'Пробег', example: '45 000 км' })
  @IsOptional()
  @IsString()
  mileage?: string;

  @ApiPropertyOptional({
    description: 'Информация об услуге',
    example: 'Полировка, 3 часа',
  })
  @IsOptional()
  @IsString()
  serviceInfo?: string;

  @ApiPropertyOptional({
    description: 'Цитата клиента',
    example: 'Машина как новая!',
  })
  @IsOptional()
  @IsString()
  quote?: string;

  @ApiPropertyOptional({ description: 'Автор цитаты', example: 'Иван Петров' })
  @IsOptional()
  @IsString()
  author?: string;
}
