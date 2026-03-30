import { IsString, Matches, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateConsultationDto {
  @ApiProperty({
    description: 'Имя клиента',
    example: 'Иван Иванов',
    minLength: 2,
  })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({
    description: 'Номер телефона',
    example: '+7 (999) 123-45-67',
    pattern: '^\\+?[0-9\\s()-]{6,20}$',
  })
  @IsString()
  @MinLength(6)
  @Matches(/^\+?[0-9\s()-]{6,20}$/, {
    message: 'Введите корректный номер телефона',
  })
  phone: string;
}
