import { ApiProperty } from '@nestjs/swagger';

export class ConsultationResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Иван Иванов' })
  name: string;

  @ApiProperty({ example: '+7 (999) 123-45-67' })
  phone: string;

  @ApiProperty({ example: '2025-07-15T10:30:00.000Z' })
  createdAt: Date;
}

export class PaginatedConsultationsResponseDto {
  @ApiProperty({ type: [ConsultationResponseDto] })
  data: ConsultationResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 25 })
  total: number;

  @ApiProperty({ example: 3 })
  totalPages: number;
}
