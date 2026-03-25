import { IsOptional, IsString, Matches, MinLength } from 'class-validator';

export class CreateServiceDto {
  @MinLength(2, { message: 'Название должно быть не короче 2 символов' })
  title: string;

  @IsOptional()
  subtitle?: string;

  @IsString()
  @Matches(/^[0-9\s\-–—₽.,]+$/, {
    message: 'Цена должна быть в корректном формате',
  })
  price: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9\s\-–—₽.,]+$/, {
    message: 'Цена должна быть в корректном формате',
  })
  oldPrice?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d+$/, {
    message: 'Длительность должна быть целым числом',
  })
  duration?: string;
}
