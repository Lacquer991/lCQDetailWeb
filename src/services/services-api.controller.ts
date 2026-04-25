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
  DefaultValuePipe,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import {
  ServiceResponseDto,
  PaginatedServicesResponseDto,
} from './dto/service-response.dto';
import { CacheControl } from '../decorators/cache-control.decorator';
import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager';
import { PaginationHeadersInterceptor } from '../interceptors/pagination-headers.interceptor';

@ApiTags('Services')
@Controller('api/services')
@UseInterceptors(PaginationHeadersInterceptor)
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
  })
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(10000)
  @CacheControl('public, max-age=10')
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    const { data, total } = await this.servicesService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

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
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(10000)
  @CacheControl('public, max-age=10')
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
  ) {
    const { data, total } = await this.servicesService.findReviewsByService(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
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
  ) {
    const { data, total } = await this.servicesService.findBookingsByService(
      id,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать новую услугу' })
  @ApiResponse({ status: 201, description: 'Услуга создана' })
  @ApiResponse({ status: 400, description: 'Некорректные данные' })
  async create(@Body() dto: CreateServiceDto) {
    return this.servicesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Полностью обновить услугу' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({ status: 200, description: 'Услуга обновлена' })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateServiceDto,
  ) {
    return this.servicesService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Частично обновить услугу' })
  @ApiParam({ name: 'id', description: 'ID услуги', example: 1 })
  @ApiResponse({ status: 200, description: 'Услуга обновлена' })
  @ApiResponse({ status: 404, description: 'Услуга не найдена' })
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
