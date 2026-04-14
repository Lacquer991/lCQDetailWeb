import { IsString, IsInt, Min, Max, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateReviewDto {
  @IsString()
  author: string;

  @IsString()
  text: string;

  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsOptional()
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  serviceId: number;

  @IsOptional()
  @IsInt()
  userId?: number;
}
