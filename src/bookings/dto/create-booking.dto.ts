import { IsString, IsInt, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty({
    description: 'Дата записи в формате YYYY-MM-DD',
    example: '2025-07-15',
  })
  @IsString()
  date: string;

  @ApiPropertyOptional({
    description: 'Время записи в формате HH:MM',
    example: '14:30',
  })
  @IsOptional()
  @IsString()
  time?: string;

  @ApiProperty({
    description: 'Тип автомобиля',
    example: 'Седан',
  })
  @IsString()
  carType: string;

  @ApiProperty({
    description: 'ID услуги',
    example: 1,
  })
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  serviceId: number;

  @ApiProperty({
    description: 'ID локации',
    example: 1,
  })
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  locationId: number;

  @ApiPropertyOptional({
    description: 'ID пользователя (устанавливается автоматически)',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  userId?: number;
}
