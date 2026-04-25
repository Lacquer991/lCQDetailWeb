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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { GalleryService } from './gallery.service';
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto';
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto';
import { FileValidationInterceptor } from '../interceptors/file-validation.interceptor';

@ApiTags('Gallery')
@Controller('api/gallery')
export class GalleryApiController {
  constructor(private readonly galleryService: GalleryService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все элементы галереи' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({ status: 200, description: 'Список элементов галереи' })
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { data, total } = await this.galleryService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);

    const links: string[] = [];
    const baseUrl = '/api/gallery';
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
  @ApiOperation({ summary: 'Получить элемент галереи по ID' })
  @ApiParam({ name: 'id', description: 'ID элемента' })
  @ApiResponse({ status: 200, description: 'Элемент галереи' })
  @ApiResponse({ status: 404, description: 'Не найдено' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.galleryService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Создать элемент галереи' })
  @ApiResponse({ status: 201, description: 'Создано' })
  async create(@Body() dto: CreateGalleryItemDto) {
    return this.galleryService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить элемент галереи' })
  @ApiParam({ name: 'id', description: 'ID элемента' })
  @ApiResponse({ status: 200, description: 'Обновлено' })
  @ApiResponse({ status: 404, description: 'Не найдено' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGalleryItemDto,
  ) {
    return this.galleryService.update(id, dto);
  }

  @Post(':id/image')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
    FileValidationInterceptor,
  )
  @ApiOperation({ summary: 'Загрузить изображение' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary', description: 'Изображение' },
        alt: { type: 'string', description: 'Alt-текст' },
        caption: { type: 'string', description: 'Подпись' },
      },
    },
  })
  @ApiParam({ name: 'id', description: 'ID элемента галереи' })
  @ApiResponse({ status: 201, description: 'Изображение загружено' })
  @ApiResponse({ status: 400, description: 'Ошибка валидации файла' })
  @ApiResponse({ status: 404, description: 'Элемент не найден' })
  async uploadImage(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { alt?: string; caption?: string },
  ) {
    return this.galleryService.uploadImage(id, file, body.alt, body.caption);
  }

  @Delete('image/:imageId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить изображение' })
  @ApiParam({ name: 'imageId', description: 'ID изображения' })
  @ApiResponse({ status: 204, description: 'Изображение удалено' })
  @ApiResponse({ status: 404, description: 'Не найдено' })
  async deleteImage(@Param('imageId', ParseIntPipe) imageId: number) {
    await this.galleryService.deleteImage(imageId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Удалить элемент галереи' })
  @ApiParam({ name: 'id', description: 'ID элемента' })
  @ApiResponse({ status: 204, description: 'Удалено' })
  @ApiResponse({ status: 404, description: 'Не найдено' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.galleryService.remove(id);
  }
}
