import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ServiceResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Комплексная мойка' })
  title: string;

  @ApiPropertyOptional({ example: 'Включает салон и кузов' })
  subtitle: string | null;

  @ApiProperty({ example: '1500' })
  price: string;

  @ApiPropertyOptional({ example: '2000' })
  oldPrice: string | null;

  @ApiPropertyOptional({ example: '60' })
  duration: string | null;
}

export class PaginatedServicesResponseDto {
  @ApiProperty({ type: [ServiceResponseDto] })
  data: ServiceResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 20 })
  total: number;

  @ApiProperty({ example: 2 })
  totalPages: number;
}
