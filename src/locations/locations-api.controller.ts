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
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import {
  LocationResponseDto,
  PaginatedLocationsResponseDto,
} from './dto/location-response.dto';

@ApiTags('Locations')
@Controller('api/locations')
export class LocationsApiController {
  constructor(private readonly locationsService: LocationsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все локации с пагинацией' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Список локаций',
    type: PaginatedLocationsResponseDto,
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
    const { data, total } = await this.locationsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/locations';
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
  @ApiOperation({ summary: 'Получить локацию по ID' })
  @ApiParam({ name: 'id', description: 'ID локации', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Найденная локация',
    type: LocationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Локация не найдена' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.locationsService.findOne(id);
  }

  @Get(':id/bookings')
  @ApiOperation({ summary: 'Получить все записи локации' })
  @ApiParam({ name: 'id', description: 'ID локации', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Записи локации' })
  @ApiResponse({ status: 404, description: 'Локация не найдена' })
  async findBookings(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.locationsService.findBookingsByLocation(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/locations/${id}/bookings`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать новую локацию' })
  @ApiResponse({
    status: 201,
    description: 'Локация создана',
    type: LocationResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async create(@Body() dto: CreateLocationDto) {
    return this.locationsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Полностью обновить локацию' })
  @ApiParam({ name: 'id', description: 'ID локации', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Локация обновлена',
    type: LocationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Локация не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateLocationDto,
  ) {
    return this.locationsService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Частично обновить локацию' })
  @ApiParam({ name: 'id', description: 'ID локации', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Локация обновлена',
    type: LocationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Локация не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLocationDto,
  ) {
    return this.locationsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить локацию' })
  @ApiParam({ name: 'id', description: 'ID локации', example: 1 })
  @ApiResponse({ status: 204, description: 'Локация удалена' })
  @ApiResponse({ status: 404, description: 'Локация не найдена' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.locationsService.remove(id);
  }
}
