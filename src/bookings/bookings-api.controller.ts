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
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';
import {
  BookingResponseDto,
  PaginatedBookingsResponseDto,
} from './dto/booking-response.dto';

@ApiTags('Bookings')
@Controller('api/bookings')
export class BookingsApiController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все записи с пагинацией' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Номер страницы (по умолчанию 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Количество записей на странице (по умолчанию 10)',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Список записей с пагинацией',
    type: PaginatedBookingsResponseDto,
    headers: {
      Link: {
        description: 'Ссылки на предыдущую и следующую страницы',
        schema: {
          type: 'string',
          example:
            '</api/bookings?page=2&limit=10>; rel="next", </api/bookings?page=1&limit=10>; rel="prev"',
        },
      },
    },
  })
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.bookingsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/bookings';

    if (page > 1) {
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    }
    if (page < totalPages) {
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);
    }
    links.push(`<${baseUrl}?page=1&limit=${limit}>; rel="first"`);
    links.push(`<${baseUrl}?page=${totalPages}&limit=${limit}>; rel="last"`);

    if (links.length > 0) {
      res.setHeader('Link', links.join(', '));
    }

    return {
      data,
      page,
      limit,
      total,
      totalPages,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить запись по ID' })
  @ApiParam({ name: 'id', description: 'ID записи', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Найденная запись',
    type: BookingResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Запись не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректный ID' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать новую запись' })
  @ApiResponse({
    status: 201,
    description: 'Запись успешно создана',
    type: BookingResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Некорректные данные в теле запроса',
  })
  async create(@Body() dto: CreateBookingDto) {
    return this.bookingsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Полностью обновить запись' })
  @ApiParam({ name: 'id', description: 'ID записи', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Запись успешно обновлена',
    type: BookingResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Запись не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateBookingDto) {
    return this.bookingsService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Частично обновить запись' })
  @ApiParam({ name: 'id', description: 'ID записи', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Запись успешно обновлена',
    type: BookingResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Запись не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Обновить статус записи' })
  @ApiParam({ name: 'id', description: 'ID записи', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Статус обновлён',
    type: BookingResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Запись не найдена' })
  @ApiResponse({ status: 400, description: 'Некорректный статус' })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingStatusDto,
  ) {
    return this.bookingsService.updateStatus(id, dto.status);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить запись' })
  @ApiParam({ name: 'id', description: 'ID записи', example: 1 })
  @ApiResponse({ status: 204, description: 'Запись удалена' })
  @ApiResponse({ status: 404, description: 'Запись не найдена' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.bookingsService.remove(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Получить все записи пользователя' })
  @ApiParam({ name: 'userId', description: 'ID пользователя', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Записи пользователя',
    type: PaginatedBookingsResponseDto,
  })
  async findByUser(
    @Param('userId', ParseIntPipe) userId: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.bookingsService.findByUserPaginated(
      userId,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/bookings/user/${userId}`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }
}
