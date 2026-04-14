import { Controller, Get, Query, Render, Req, Res } from '@nestjs/common';
import express from 'express';
import { ReviewsService } from './reviews/reviews.service';
import { ServicesService } from './services/services.service';
import { LocationsService } from './locations/locations.service';
import { BookingsService } from './bookings/bookings.service';
import { UsersService } from './users/users.service';
import { ConsultationsService } from './consultations/consultations.service';

@Controller()
export class AppController {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly servicesService: ServicesService,
    private readonly locationsService: LocationsService,
    private readonly usersService: UsersService,
    private readonly bookingsService: BookingsService,
    private readonly consultationService: ConsultationsService,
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

  private getAuthData(req: express.Request) {
    const userId = req.session.userId;
    const userEmail = req.session.userEmail;
    return {
      isAuthenticated: !!userId,
      user: userId ? { id: userId, email: userEmail } : null,
    };
  }

  @Get()
  @Render('index')
  async getIndexPage(
    @Req() req: express.Request,
    @Query('error') error: string,
    @Query('success') success: string,
  ) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const reviews = await this.reviewsService.findAll();
    const services = await this.servicesService.findAll();
    const locations = await this.locationsService.findAll();
    const cities = [...new Set(locations.map((l) => l.city))];

    const errorMessages: Record<string, string> = {
      booking: 'Ошибка при создании записи',
      true: 'Произошла ошибка',
    };

    const successMessages: Record<string, string> = {
      booking: 'Вы успешно записаны!',
      consult: 'Заявка на консультацию отправлена!',
    };

    return {
      title: 'LCQ Detail',
      keywords: 'LCQ Detail, детейлинг, уход за автомобилем',
      description: 'LCQ Detail — профессиональные услуги детейлинга.',
      extraStyles: ['mainPageStyle.css'],
      extraScripts: ['cityFilter.js', 'consultations/initConsultForm.js'],
      isAuthenticated,
      user,
      showCitySelect: true,
      cities,
      error: error ? errorMessages[error] || 'Произошла ошибка' : null,
      success: success ? successMessages[success] || 'Успешно' : null,
      carTypes: [
        { value: 'sedan', label: 'Седан' },
        { value: 'coupe', label: 'Купе' },
        { value: 'suv', label: 'SUV' },
        { value: 'hatchback', label: 'Хэтчбек' },
      ],
      serviceTypes: services.map((s) => ({
        value: s.id.toString(),
        label: s.title,
      })),
      addresses: locations.map((l) => ({
        value: l.id.toString(),
        label: `${l.city}, ${l.address}`,
        city: l.city,
      })),
      reviews: reviews.slice(0, 3).map((r) => ({
        title: 'Отзыв',
        stars: '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating),
        author: r.author,
        text: r.text,
      })),
      footerLinks: this.getFooterLinks('/'),
    };
  }

  @Get('about')
  @Render('about')
  getAboutPage(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    return {
      title: 'LCQ Detail - О компании',
      keywords: 'о нас LCQ Detail, история компании',
      description: 'Узнайте о компании LCQ Detail.',
      extraStyles: ['aboutStyle.css'],
      isAuthenticated,
      user,
      headerTitle: 'О нас',
      headerSubtitle:
        'Реальные результаты наших профессиональных детейлинг-услуг',
      footerLinks: this.getFooterLinks('/about'),
    };
  }

  @Get('login')
  @Render('login')
  getLoginPage(@Req() req: express.Request) {
    const { isAuthenticated } = this.getAuthData(req);
    if (isAuthenticated) {
      //
    }
    return {
      title: 'LCQ Detail - Вход',
      keywords: 'LCQ Detail, вход, авторизация',
      description: 'Вход в личный кабинет LCQ Detail.',
      extraStyles: ['loginStyle.css'],
      isAuthenticated,
      footerLinks: [
        { url: '/', text: 'Главная' },
        { url: '/about', text: 'О нас' },
      ],
    };
  }

  @Get('registration')
  @Render('registration')
  getRegistrationPage(@Req() req: express.Request) {
    const { isAuthenticated } = this.getAuthData(req);
    return {
      title: 'LCQ Detail - Регистрация',
      keywords: 'LCQ Detail, регистрация',
      description: 'Регистрация в LCQ Detail.',
      extraStyles: ['registrationStyle.css'],
      isAuthenticated,
      footerLinks: [
        { url: '/', text: 'Главная' },
        { url: '/about', text: 'О нас' },
      ],
    };
  }

  @Get('gallery')
  @Render('gallery')
  getGalleryPage(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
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
      galleryItems: [
        {
          carModel: 'Марка/ модель авто',
          mileage: 'Пробег',
          serviceInfo: 'Услуга и потраченное время',
          quote: 'Отличный сервис, машина сияет как новая!',
          author: 'Иван Петров',
          images: [
            { src: '/img/detail1.jpg', alt: 'До', caption: 'До детейлинга' },
            {
              src: '/img/detail2.jpg',
              alt: 'После',
              caption: 'После обработки',
            },
          ],
        },
        {
          carModel: 'Марка/ модель авто',
          mileage: 'Пробег',
          serviceInfo: 'Услуга и потраченное время',
          quote: 'Отличный сервис, машина сияет как новая!',
          author: 'Иван Петров',
          images: [
            { src: '/img/detail3.jpg', alt: 'До', caption: 'До детейлинга' },
            {
              src: '/img/detail4.jpg',
              alt: 'После',
              caption: 'После обработки',
            },
          ],
        },
      ],
      footerLinks: this.getFooterLinks('/gallery'),
    };
  }

  @Get('account')
  async getAccountPage(
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const { isAuthenticated, user } = this.getAuthData(req);

    if (!isAuthenticated || !user) {
      return res.redirect('/login');
    }

    const fullUser = await this.usersService.findOne(user.id);
    const bookings = await this.bookingsService.findByUser(user.id);

    const statusLabels: Record<string, string> = {
      PENDING: 'Ожидание',
      CONFIRMED: 'Подтверждена',
      COMPLETED: 'Завершена',
      CANCELLED: 'Отменена',
    };
    res.set('Cache-Control', 'no-store');
    res.render('account', {
      layout: 'layouts/main',
      title: 'LCQ Detail - Лич. Кабинет',
      keywords: 'LCQ Detail, личный кабинет',
      description: 'Личный кабинет LCQ Detail.',
      extraStyles: ['accountStyle.css'],
      extraScripts: ['account/toggleForm.js'],
      isAuthenticated,
      showAccount: false,
      user: {
        email: fullUser.email,
        phone: fullUser.phone || 'Не указан',
        visits: bookings.length,
        discount: fullUser.discount,
      },
      visitHistory: bookings.map((b, i) => ({
        number: i + 1,
        date: new Date(b.date).toLocaleDateString('ru-RU'),
        service: b.service.title,
        status: statusLabels[b.status] || b.status,
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        sum: b.totalPrice ? `${b.totalPrice} ₽` : b.service.price,
      })),
      footerLinks: this.getFooterLinks('/account'),
    });
  }
}
