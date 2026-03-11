import { IsString, MinLength } from 'class-validator';

export class CreateConsultationDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(6)
  phone: string;
}
