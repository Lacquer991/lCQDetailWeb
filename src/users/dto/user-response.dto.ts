import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiPropertyOptional({ example: '+79991234567' })
  phone: string | null;

  @ApiProperty({ example: '2025-07-10T12:00:00.000Z' })
  createdAt: Date;
}

export class UserWithRelationsResponseDto extends UserResponseDto {
  @ApiProperty({
    description: 'Записи пользователя',
    type: 'array',
    items: { type: 'object' },
  })
  bookings: object[];

  @ApiProperty({
    description: 'Отзывы пользователя',
    type: 'array',
    items: { type: 'object' },
  })
  reviews: object[];
}

export class PaginatedUsersResponseDto {
  @ApiProperty({ type: [UserResponseDto] })
  data: UserResponseDto[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 50 })
  total: number;

  @ApiProperty({ example: 5 })
  totalPages: number;
}
