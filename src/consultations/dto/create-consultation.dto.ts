import { IsString, Matches, MinLength } from 'class-validator';

export class CreateConsultationDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(6)
  @Matches(/^\+?[0-9\s()-]{6,20}$/, {
    message: 'Введите корректный номер телефона',
  })
  phone: string;
}
