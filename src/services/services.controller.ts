import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Render,
  Res,
  ParseIntPipe,
  Req,
  Sse,
} from '@nestjs/common';
import express from 'express';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { map, Observable } from 'rxjs';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Sse('events')
  sse(): Observable<MessageEvent> {
    return this.servicesService.getEvents().pipe(
      map((event) => {
        return { type: event.type, data: event.data } as MessageEvent;
      }),
    );
  }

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
  @Render('services')
  async findAll(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const services = await this.servicesService.findAll();
    return {
      title: 'LCQ Detail - Услуги',
      keywords: 'услуги детейлинг, мойка, полировка, керамика',
      description: 'Полный каталог услуг LCQ Detail.',
      extraStyles: ['serviceStyle.css'],
      isAuthenticated,
      user,
      headerTitle: 'Что мы предлагаем',
      headerSubtitle: 'Список наших услуг под любые пожелания и бюджеты',
      services,
      footerLinks: this.getFooterLinks('/services'),
    };
  }

  @Get('admin')
  @Render('services/show')
  async admin(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const services = await this.servicesService.findAll();
    return {
      title: 'Управление услугами',
      extraStyles: ['servicesAdminStyle.css'],
      extraScripts: ['services/admin.js'],
      isAuthenticated,
      user,
      services,
    };
  }

  @Post()
  async create(@Body() dto: CreateServiceDto, @Res() res: express.Response) {
    try {
      await this.servicesService.create(dto);
      res.redirect('/services/admin');
    } catch (error) {
      console.error('Ошибка создания услуги:', error);
      res.redirect('/services/admin?error=true');
    }
  }

  @Post(':id/update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateServiceDto,
    @Res() res: express.Response,
  ) {
    try {
      await this.servicesService.update(id, dto);
      res.redirect('/services/admin');
    } catch (error) {
      console.error('Ошибка обновления услуги:', error);
      res.redirect('/services/admin?error=true');
    }
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.servicesService.remove(id);
      res.redirect('/services/admin');
    } catch (error) {
      console.error('Ошибка удаления услуги:', error);
      res.redirect('/services/admin?error=true');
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
