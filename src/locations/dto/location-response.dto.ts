import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LocationResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Москва' })
  city: string;

  @ApiProperty({ example: 'ул. Ленина, 10' })
  address: string;

  @ApiPropertyOptional({ example: '+7 (495) 123-45-67' })
  phone: string | null;
}

export class PaginatedLocationsResponseDto {
  @ApiProperty({ type: [LocationResponseDto] })
  data: LocationResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 15 })
  total: number;

  @ApiProperty({ example: 2 })
  totalPages: number;
}
