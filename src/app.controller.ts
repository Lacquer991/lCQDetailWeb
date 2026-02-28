import { Controller, Get, Query, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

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
  @Render('index')
  getIndexPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';

    return {
      title: 'LCQ Detail',
      keywords:
        'LCQ Detail, детейлинг, уход за автомобилем, мойка, полировка, автосервис, запись онлайн',
      description:
        'LCQ Detail — профессиональные услуги детейлинга и ухода за автомобилем.',
      extraStyles: ['mainPageStyle.css'],
      extraScripts: ['auth/loginButton.js'],
      isAuthenticated,
      user: isAuthenticated ? { name: 'current user' } : null,
      showCitySelect: true,
      carTypes: [
        { value: 'sedan', label: 'Седан' },
        { value: 'coupe', label: 'Купе' },
        { value: 'suv', label: 'SUV' },
        { value: 'hatchback', label: 'Хэтчбек' },
      ],
      serviceTypes: [
        { value: 'washing', label: 'Мойка' },
        { value: 'detailing', label: 'Детейлинг' },
        { value: 'polishing', label: 'Полировка' },
      ],
      addresses: [
        { value: 'address1', label: 'Адрес 1' },
        { value: 'address2', label: 'Адрес 2' },
        { value: 'address3', label: 'Адрес 3' },
      ],
      reviews: [
        {
          title: 'Отзыв 1',
          stars: '★★★★★',
          author: 'Имя Фамилия',
          text: 'Текст отзыва клиента',
        },
        {
          title: 'Отзыв 2',
          stars: '★★★★☆',
          author: 'Имя Фамилия',
          text: 'Текст отзыва клиента',
        },
        {
          title: 'Отзыв 3',
          stars: '★★★★★',
          author: 'Имя Фамилия',
          text: 'Текст отзыва клиента',
        },
      ],
      footerLinks: this.getFooterLinks('/'),
    };
  }

  @Get('about')
  @Render('about')
  getAboutPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';
    return {
      title: 'LCQ Detail - О компании',
      keywords:
        'о нас LCQ Detail, история компании, ценности, автосервис, команда',
      description:
        'Узнайте о компании LCQ Detail: история, ценности, принципы работы.',
      extraStyles: ['aboutStyle.css'],
      extraScripts: ['auth/loginButton.js'],
      isAuthenticated,
      headerTitle: 'О нас',
      headerSubtitle:
        'Реальные результаты наших профессиональных детейлинг-услуг',
      footerLinks: this.getFooterLinks('/about'),
    };
  }

  @Get('login')
  @Render('login')
  getLoginPage() {
    return {
      title: 'LCQ Detail - Вход',
      keywords: 'LCQ Detail, вход, авторизация, личный кабинет',
      description: 'Вход в личный кабинет LCQ Detail.',
      extraStyles: ['loginStyle.css'],
      extraScripts: ['auth/login.js'],
      footerLinks: [
        { url: '/', text: 'Главная' },
        { url: '/about', text: 'О нас' },
      ],
    };
  }

  @Get('registration')
  @Render('registration')
  getRegistrationPage() {
    return {
      title: 'LCQ Detail - Регистрация',
      keywords: 'LCQ Detail, регистрация, создать аккаунт',
      description: 'Регистрация в LCQ Detail.',
      extraStyles: ['registrationStyle.css'],
      extraScripts: ['auth/register.js'],
      footerLinks: [
        { url: '/', text: 'Главная' },
        { url: '/about', text: 'О нас' },
      ],
    };
  }

  @Get('services')
  @Render('services')
  getServicesPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';
    return {
      title: 'LCQ Detail - Услуги',
      keywords: 'услуги детейлинг, мойка, полировка, керамика, защита кузова',
      description: 'Полный каталог услуг LCQ Detail.',
      extraStyles: ['serviceStyle.css'],
      extraScripts: ['auth/loginButton.js'],
      isAuthenticated,
      headerTitle: 'Что мы предлагаем',
      headerSubtitle: 'Список наших услуг под любые пожелания и бюджеты',
      services: [
        {
          title: 'Быстрая мойка',
          subtitle: 'Быстрая мойка для тех, кто спешит',
          features: ['Мойка и сушка кузова', 'Чистка шин', 'Мойка окон'],
          oldPrice: '2000 ₽',
          price: '1500 ₽',
          time: '20-30 мин.',
        },
        {
          title: 'Детейлинг салона',
          subtitle: 'Глубокая очистка интерьера автомобиля',
          features: [
            'Чистка ковриков и сидений',
            'Чистка всех поверхностей пылесосом',
            'Обработка всех панелей',
          ],
          oldPrice: '3500 ₽',
          price: '3000 ₽',
          time: '45-60 мин.',
        },
        {
          title: 'Полный комплекс',
          subtitle: 'Полная очистка автомобиля',
          features: [
            'Мойка кузова',
            'Мойка подвески + днища',
            'Детейлинг салона',
          ],
          price: '6000 ₽',
          time: '60-90 мин.',
        },
        {
          title: 'Нанесение керамики',
          subtitle: 'Защита кузова на долгое время',
          features: [
            'Полировка кузова',
            'Нанесение керамического покрытия',
            'Глубокое очищение кузова',
          ],
          price: '15000 ₽',
          time: '120-150 мин.',
        },
        {
          title: 'Полировка кузова',
          subtitle: 'Удаление царапин и восстановление блеска',
          features: [
            'Механическая полировка',
            'Нанесение защитного воска',
            'Глубокая очистка поверхностей',
          ],
          price: '6000 - 15000 ₽',
          time: '60-90 мин.',
        },
        {
          title: 'Детейлинг подкапотного пространства',
          subtitle: 'Чистка и уход за моторным отсеком',
          features: [
            'Очистка моторного отсека',
            'Обработка защитными средствами',
            'Проверка всех видимых элементов',
          ],
          price: '3000 ₽',
          time: '45-60 мин.',
        },
      ],
      footerLinks: this.getFooterLinks('/services'),
    };
  }

  @Get('gallery')
  @Render('gallery')
  getGalleryPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';
    return {
      title: 'LCQ Detail - Галерея проектов',
      keywords: 'галерея LCQ Detail, фото до и после, уход за авто',
      description: 'Галерея работ LCQ Detail.',
      extraStyles: ['galleryStyle.css'],
      extraScripts: ['auth/loginButton.js'],
      isAuthenticated,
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
            {
              src: '/img/detail1.jpg',
              alt: 'Результат до',
              caption: 'Состояние автомобиля до детейлинга',
            },
            {
              src: '/img/detail2.jpg',
              alt: 'Результат после',
              caption: 'Автомобиль после полной обработки',
            },
            {
              src: '/img/detail5.jpg',
              alt: 'Результат до',
              caption: 'Состояние автомобиля до детейлинга',
            },
            {
              src: '/img/detail6.jpg',
              alt: 'Результат после',
              caption: 'Автомобиль после полной обработки',
            },
          ],
        },
        {
          carModel: 'Марка/ модель авто',
          mileage: 'Пробег',
          serviceInfo: 'Услуга и потраченное время',
          quote: 'Сделали быстро и качественно! Респект!',
          author: 'Николай Петров',
          images: [
            {
              src: '/img/detail3.jpg',
              alt: 'Результат до',
              caption: 'Состояние автомобиля до детейлинга',
            },
            {
              src: '/img/detail4.jpg',
              alt: 'Результат после',
              caption: 'Автомобиль после полной обработки',
            },
          ],
        },
      ],
      footerLinks: this.getFooterLinks('/gallery'),
    };
  }

  @Get('reviews')
  @Render('reviews')
  getReviewsPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';
    return {
      title: 'LCQ Detail - Отзывы',
      keywords: 'LCQ Detail, отзывы клиентов, мнения, впечатления',
      description: 'Отзывы клиентов о работе LCQ Detail.',
      extraStyles: ['reviewStyle.css'],
      extraScripts: ['reviews/ReviewsModule.js', 'auth/loginButton.js'],
      isAuthenticated,
      headerTitle: 'Отзывы наших клиентов',
      headerSubtitle: 'Честные отзывы о нашей работе',
      serviceOptions: [
        'Мойка кузова',
        'Полировка кузова',
        'Детейлинг салона',
        'Керамика',
        'Химчистка салона',
        'Полировка стекол',
      ],
      footerLinks: this.getFooterLinks('/reviews'),
    };
  }

  @Get('account')
  @Render('account')
  getAccountPage(@Query('auth') auth: string) {
    const isAuthenticated = auth === 'true';
    return {
      title: 'LCQ Detail - Лич. Кабинет',
      keywords: 'LCQ Detail, личный кабинет, профиль пользователя',
      description: 'Личный кабинет LCQ Detail.',
      extraStyles: ['accountStyle.css'],
      extraScripts: ['auth/loginButton.js'],
      isAuthenticated,
      showAccount: true,
      user: {
        email: 'user@example.com',
        phone: '+7 (186) 920-07-02',
        visits: 12,
        discount: 10,
      },
      visitHistory: [
        {
          number: 1,
          date: '12.09.2025',
          service: 'Полировка кузова',
          sum: '4500 ₽',
        },
        {
          number: 2,
          date: '21.09.2025',
          service: 'Химчистка салона',
          sum: '3500 ₽',
        },
        {
          number: 3,
          date: '01.10.2025',
          service: 'Мойка премиум',
          sum: '1500 ₽',
        },
        {
          number: 4,
          date: '03.10.2025',
          service: 'Полировка фар',
          sum: '1000 ₽',
        },
      ],
      footerLinks: this.getFooterLinks('/account'),
    };
  }
}
