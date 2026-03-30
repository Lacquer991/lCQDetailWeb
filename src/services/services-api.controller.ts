import {
  Controller,
  Get,
  Post,
  Put,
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
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import {
  ServiceResponseDto,
  PaginatedServicesResponseDto,
} from './dto/service-response.dto';

@ApiTags('Services')
@Controller('api/services')
export class ServicesApiController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все услуги с пагинацией' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Список услуг',
    type: PaginatedServicesResponseDto,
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
    const { data, total } = await this.servicesService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/services';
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
  @ApiOperation({ summary: 'Получить услугу по ID' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Найденная услуга',
    type: ServiceResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.findOne(id);
  }

  @Get(':id/reviews')
  @ApiOperation({ summary: 'Получить отзывы услуги' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Отзывы услуги' })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  async findReviews(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.servicesService.findReviewsByService(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/services/${id}/reviews`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Get(':id/bookings')
  @ApiOperation({ summary: 'Получить записи услуги' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Записи услуги' })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  async findBookings(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.servicesService.findBookingsByService(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/services/${id}/bookings`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать новую услугу' })
  @ApiResponse({
    status: 201,
    description: 'Услуга создана',
    type: ServiceResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async create(@Body() dto: CreateServiceDto) {
    return this.servicesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Полностью обновить услугу' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Услуга обновлена',
    type: ServiceResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateServiceDto,
  ) {
    return this.servicesService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Частично обновить услугу' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Услуга обновлена',
    type: ServiceResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateServiceDto,
  ) {
    return this.servicesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить услугу' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({ status: 204, description: 'Услуга удалена' })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.servicesService.remove(id);
  }
}
