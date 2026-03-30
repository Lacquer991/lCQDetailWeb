import { IsString, IsInt, Min, Max, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty({ description: 'Имя автора', example: 'Иван Иванов' })
  @IsString()
  author: string;

  @ApiProperty({
    description: 'Текст отзыва',
    example: 'Отличный сервис, рекомендую!',
  })
  @IsString()
  text: string;

  @ApiProperty({
    description: 'Оценка от 1 до 5',
    example: 5,
    minimum: 1,
    maximum: 5,
  })
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @ApiPropertyOptional({ description: 'ID услуги', example: 1 })
  @IsOptional()
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  serviceId: number;

  @ApiPropertyOptional({
    description: 'ID пользователя (устанавливается автоматически)',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  userId?: number;
}
