import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Адрес электронный почты',
    example: 'qwe@gmail.com',
  })
  @IsEmail({}, { message: 'Некорректный email' })
  email: string;

  @ApiPropertyOptional({
    description: ' Номер телефона',
    example: '+79991234567',
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Пароль',
    example: '12345678',
    minLength: 6,
  })
  @IsString()
  @MinLength(6, { message: 'Пароль должен быть не короче 6 символов' })
  password: string;
}
