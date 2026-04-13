import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Render,
  Res,
  Req,
  ParseIntPipe,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import express from 'express';
import { GalleryService } from './gallery.service';
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto';
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto';

@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  private getFooterLinks(currentPage: string) {
    const allLinks = [
      { url: '/', text: 'Главная' },
      { url: '/services', text: 'Услуги' },
      { url: '/gallery', text: 'Галерея' },
      { url: '/reviews', text: 'Отзывы' },
      { url: '/about', text: 'О нас' },
    ];
    return allLinks.filter((link) => link.url !== currentPage);
  }

  @Get()
  @Render('gallery')
  async getGalleryPage(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const items = await this.galleryService.findAll();

    return {
      title: 'LCQ Detail - Галерея проектов',
      keywords: 'галерея LCQ Detail',
      description: 'Галерея работ LCQ Detail.',
      extraStyles: ['galleryStyle.css'],
      isAuthenticated,
      user,
      headerTitle: 'Галерея наших проектов',
      headerSubtitle:
        'Реальные результаты наших профессиональных детейлинг-услуг',
      galleryItems: items.map((item) => ({
        id: item.id,
        carModel: item.carModel,
        mileage: item.mileage || 'Не указан',
        serviceInfo: item.serviceInfo || 'Не указана',
        quote: item.quote || '',
        author: item.author || '',
        images: item.images.map((img) => ({
          id: img.id,
          src: img.url,
          alt: img.alt || 'Фото',
          caption: img.caption || '',
        })),
      })),
      footerLinks: this.getFooterLinks('/gallery'),
    };
  }

  @Get('admin')
  @Render('gallery/show')
  async adminPage(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const items = await this.galleryService.findAll();

    return {
      title: 'Управление галереей',
      extraStyles: ['galleryAdminStyle.css'],
      extraScripts: ['gallery/admin.js'],
      isAuthenticated,
      user,
      items: items.map((item) => ({
        ...item,
        images: item.images.map((img) => ({
          id: img.id,
          src: img.url,
          alt: img.alt || 'Фото',
          caption: img.caption || '',
        })),
      })),
    };
  }

  @Post()
  async create(
    @Body() dto: CreateGalleryItemDto,
    @Res() res: express.Response,
  ) {
    try {
      await this.galleryService.create(dto);
      res.redirect('/gallery/admin');
    } catch (error: unknown) {
      console.error('Ошибка создания элемента галереи:', error);
      res.redirect('/gallery/admin?error=true');
    }
  }

  @Post(':id/update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGalleryItemDto,
    @Res() res: express.Response,
  ) {
    try {
      await this.galleryService.update(id, dto);
      res.redirect('/gallery/admin');
    } catch (error: unknown) {
      console.error('Ошибка обновления элемента галереи:', error);
      res.redirect('/gallery/admin?error=update');
    }
  }

  @Post(':id/upload')
  @UseInterceptors(
    FilesInterceptor('images', 10, {
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async uploadImages(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() body: { alt?: string; caption?: string },
    @Res() res: express.Response,
  ) {
    try {
      for (const file of files) {
        await this.galleryService.uploadImage(id, file, body.alt, body.caption);
      }
      res.redirect('/gallery/admin');
    } catch (error: unknown) {
      console.error('Ошибка загрузки изображений:', error);
      res.redirect('/gallery/admin?error=upload');
    }
  }

  @Post('image/:imageId/delete')
  async deleteImage(
    @Param('imageId', ParseIntPipe) imageId: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.galleryService.deleteImage(imageId);
      res.redirect('/gallery/admin');
    } catch (error: unknown) {
      console.error('Ошибка удаления изображения:', error);
      res.redirect('/gallery/admin?error=delete');
    }
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.galleryService.remove(id);
      res.redirect('/gallery/admin');
    } catch (error: unknown) {
      console.error('Ошибка удаления элемента:', error);
      res.redirect('/gallery/admin?error=delete');
    }
  }

  private getAuthData(req: express.Request) {
    const userId = req.session.userId;
    const userEmail = req.session.userEmail;
    return {
      isAuthenticated: !!userId,
      user: userId ? { id: userId, email: userEmail } : null,
    };
  }
}
