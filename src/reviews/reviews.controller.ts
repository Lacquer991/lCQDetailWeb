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
} from '@nestjs/common';
import express from 'express';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { ServicesService } from '../services/services.service';

@Controller('reviews')
export class ReviewsController {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly servicesService: ServicesService,
  ) {}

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
  @Render('reviews')
  async findAll(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const reviews = await this.reviewsService.findAll();
    const services = await this.servicesService.findAll();
    return {
      title: 'LCQ Detail - Отзывы',
      keywords: 'LCQ Detail, отзывы клиентов',
      description: 'Отзывы клиентов о работе LCQ Detail.',
      extraStyles: ['reviewStyle.css'],
      isAuthenticated,
      user,
      currentUserId: user?.id || null,
      extraScripts: ['reviews/ReviewsModule.js'],
      headerTitle: 'Отзывы наших клиентов',
      headerSubtitle: 'Честные отзывы о нашей работе',
      reviews: reviews.map((r) => ({
        id: r.id,
        author: r.author,
        service: r.service?.title || 'Не указана',
        serviceId: r.serviceId,
        text: r.text,
        rating: r.rating,
        userId: r.userId,
        stars: '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating),
        isOwner: user?.id === r.userId,
      })),
      services: services.map((s) => ({
        id: s.id,
        title: s.title,
      })),
      footerLinks: this.getFooterLinks('/reviews'),
    };
  }

  @Get('api')
  async findAllJson(@Req() req: express.Request) {
    const { user } = this.getAuthData(req);
    const reviews = await this.reviewsService.findAll();
    return reviews.map((r) => ({
      id: r.id,
      author: r.author,
      service: r.service?.title || 'Не указана',
      serviceId: r.serviceId,
      text: r.text,
      rating: r.rating,
      userId: r.userId,
      isOwner: user?.id === r.userId,
    }));
  }

  @Post('api/:id/update')
  async updateJson(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateReviewDto,
    @Req() req: express.Request,
  ) {
    const { user } = this.getAuthData(req);
    const review = await this.reviewsService.findOne(id);

    if (!user || review.userId !== user.id) {
      throw new Error('Нет прав на редактирование');
    }

    return this.reviewsService.update(id, dto);
  }

  @Post('api/:id/delete')
  async deleteJson(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: express.Request,
  ) {
    const { user } = this.getAuthData(req);
    const review = await this.reviewsService.findOne(id);

    if (!user || review.userId !== user.id) {
      throw new Error('Нет прав на удаление');
    }

    return this.reviewsService.remove(id);
  }

  @Post('api')
  async createJson(@Body() dto: CreateReviewDto, @Req() req: express.Request) {
    const { user } = this.getAuthData(req);

    if (!user) {
      throw new Error('Необходимо войти в аккаунт');
    }

    dto.userId = user.id;
    return this.reviewsService.create(dto);
  }

  @Post()
  async create(
    @Body() dto: CreateReviewDto,
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const { user } = this.getAuthData(req);

    if (!user) {
      return res.redirect('/login');
    }

    try {
      dto.userId = user.id;
      await this.reviewsService.create(dto);
      res.redirect('/reviews');
    } catch (error) {
      console.error('Ошибка создания отзыва:', error);
      res.redirect('/reviews?error=true');
    }
  }

  @Post(':id/update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateReviewDto,
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const { user } = this.getAuthData(req);
    const review = await this.reviewsService.findOne(id);

    if (!user || review.userId !== user.id) {
      return res.redirect('/reviews');
    }

    try {
      await this.reviewsService.update(id, dto);
      res.redirect('/reviews');
    } catch (error) {
      console.error('Ошибка обновления отзыва:', error);
      res.redirect('/reviews?error=true');
    }
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const { user } = this.getAuthData(req);
    const review = await this.reviewsService.findOne(id);

    if (!user || review.userId !== user.id) {
      return res.redirect('/reviews');
    }

    try {
      await this.reviewsService.remove(id);
      res.redirect('/reviews');
    } catch (error) {
      console.error('Ошибка удаления отзыва:', error);
      res.redirect('/reviews?error=true');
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
