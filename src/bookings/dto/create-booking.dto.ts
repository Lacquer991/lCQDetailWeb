import { IsString, IsInt, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateBookingDto {
  @IsString()
  date: string;

  @IsOptional()
  @IsString()
  time?: string;

  @IsString()
  carType: string;

  @Transform(({ value }) => parseInt(value))
  @IsInt()
  serviceId: number;

  @Transform(({ value }) => parseInt(value))
  @IsInt()
  locationId: number;

  @IsOptional()
  @IsInt()
  userId?: number;
}
