import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Res,
  DefaultValuePipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import type { Response } from 'express';
import { ConsultationsService } from './consultations.service';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';
import {
  ConsultationResponseDto,
  PaginatedConsultationsResponseDto,
} from './dto/consultation-response.dto';

@ApiTags('Consultations')
@Controller('api/consultations')
export class ConsultationsApiController {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все заявки с пагинацией' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Список заявок',
    type: PaginatedConsultationsResponseDto,
    headers: {
      Link: {
        description: 'Ссылки на страницы (HATEOAS)',
        schema: { type: 'string' },
      },
    },
  })
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.consultationsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/consultations';
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);
    links.push(`<${baseUrl}?page=1&limit=${limit}>; rel="first"`);
    links.push(`<${baseUrl}?page=${totalPages}&limit=${limit}>; rel="last"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить заявку по ID' })
  @ApiParam({ name: 'id', description: 'ID заявки', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Найденная заявка',
    type: ConsultationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Заявка не найдена' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.consultationsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать новую заявку' })
  @ApiResponse({
    status: 201,
    description: 'Заявка создана',
    type: ConsultationResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async create(@Body() dto: CreateConsultationDto) {
    return this.consultationsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить заявку' })
  @ApiParam({ name: 'id', description: 'ID заявки', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Заявка обновлена',
    type: ConsultationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Заявка не найдена' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateConsultationDto,
  ) {
    return this.consultationsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить заявку' })
  @ApiParam({ name: 'id', description: 'ID заявки', example: 1 })
  @ApiResponse({ status: 204, description: 'Заявка удалена' })
  @ApiResponse({ status: 404, description: 'Заявка не найдена' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.consultationsService.remove(id);
  }
}
