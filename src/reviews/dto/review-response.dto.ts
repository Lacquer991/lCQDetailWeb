import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReviewServiceResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Комплексная мойка' })
  title: string;
}

export class ReviewResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Иван Иванов' })
  author: string;

  @ApiProperty({ example: 'Отличный сервис, рекомендую!' })
  text: string;

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  rating: number;

  @ApiPropertyOptional({ example: 1 })
  serviceId: number | null;

  @ApiPropertyOptional({ example: 1 })
  userId: number | null;

  @ApiPropertyOptional({ type: ReviewServiceResponseDto })
  service: ReviewServiceResponseDto | null;

  @ApiProperty({ example: '2025-07-15T10:30:00.000Z' })
  createdAt: Date;
}

export class PaginatedReviewsResponseDto {
  @ApiProperty({ type: [ReviewResponseDto] })
  data: ReviewResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 30 })
  total: number;

  @ApiProperty({ example: 3 })
  totalPages: number;
}
