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
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  UserResponseDto,
  PaginatedUsersResponseDto,
} from './dto/user-response.dto';

@ApiTags('Users')
@Controller('api/users')
export class UsersApiController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Получить всех пользователей с пагинацией' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    status: 200,
    description: 'Список пользователей',
    type: PaginatedUsersResponseDto,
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
    const { data, total } = await this.usersService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/users';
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
  @ApiOperation({ summary: 'Получить пользователя по ID' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Найденный пользователь',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOnePublic(id);
  }

  @Get(':id/bookings')
  @ApiOperation({ summary: 'Получить записи пользователя' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Записи пользователя' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async findBookings(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.usersService.findBookingsByUser(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/users/${id}/bookings`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Get(':id/reviews')
  @ApiOperation({ summary: 'Получить отзывы пользователя' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Отзывы пользователя' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async findReviews(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.usersService.findReviewsByUser(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = `/api/users/${id}/reviews`;
    if (page > 1)
      links.push(`<${baseUrl}?page=${page - 1}&limit=${limit}>; rel="prev"`);
    if (page < totalPages)
      links.push(`<${baseUrl}?page=${page + 1}&limit=${limit}>; rel="next"`);

    if (links.length > 0) res.setHeader('Link', links.join(', '));

    return { data, page, limit, total, totalPages };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать нового пользователя' })
  @ApiResponse({
    status: 201,
    description: 'Пользователь создан',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  @ApiResponse({
    status: 409,
    description: 'Пользователь с таким email уже существует',
  })
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Полностью обновить пользователя' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Пользователь обновлён',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  @ApiResponse({ status: 409, description: 'Email уже занят' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Частично обновить пользователя' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Пользователь обновлён',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  @ApiResponse({ status: 409, description: 'Email уже занят' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить пользователя' })
  @ApiParam({ name: 'id', description: 'ID пользователя', example: 1 })
  @ApiResponse({ status: 204, description: 'Пользователь удалён' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.usersService.remove(id);
  }
}
