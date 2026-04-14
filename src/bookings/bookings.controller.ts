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
  Query,
} from '@nestjs/common';
import express from 'express';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { ServicesService } from '../services/services.service';
import { LocationsService } from '../locations/locations.service';

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly servicesService: ServicesService,
    private readonly locationsService: LocationsService,
  ) {}

  @Get('admin')
  @Render('bookings/show')
  async admin(
    @Req() req: express.Request,
    @Query('error') error: string,
    @Query('success') success: string,
  ) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const bookings = await this.bookingsService.findAll();

    const statusLabels: Record<string, string> = {
      PENDING: 'Ожидание',
      CONFIRMED: 'Подтверждена',
      COMPLETED: 'Завершена',
      CANCELLED: 'Отменена',
    };

    const errorMessages: Record<string, string> = {
      true: 'Произошла ошибка',
      status: 'Ошибка при обновлении статуса',
      delete: 'Ошибка при удалении записи',
    };

    const successMessages: Record<string, string> = {
      status: 'Статус записи обновлён',
      delete: 'Запись удалена',
    };

    return {
      title: 'Управление записями',
      extraStyles: ['bookingsAdminStyle.css'],
      extraScripts: ['bookings/admin.js'],
      isAuthenticated,
      user,
      error: error ? errorMessages[error] || 'Произошла ошибка' : null,
      success: success ? successMessages[success] || 'Успешно' : null,
      bookings: bookings.map((b) => ({
        id: b.id,
        date: new Date(b.date).toLocaleDateString('ru-RU'),
        time: new Date(b.date).toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        carType: b.carType,
        status: b.status,
        statusLabel: statusLabels[b.status] || b.status,
        service: b.service.title,
        location: `${b.location.city}, ${b.location.address}`,
        userEmail: b.user.email,
      })),
    };
  }

  @Post()
  async create(
    @Body() dto: CreateBookingDto,
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const { user } = this.getAuthData(req);

    if (!user) {
      return res.redirect('/login');
    }

    try {
      dto.userId = user.id;
      await this.bookingsService.create(dto);
      res.redirect('/?success=booking');
    } catch (error) {
      console.error('Ошибка создания записи:', error);
      res.redirect('/?error=booking');
    }
  }

  @Post(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: string },
    @Res() res: express.Response,
  ) {
    try {
      await this.bookingsService.updateStatus(id, body.status);
      res.redirect('/bookings/admin?success=status');
    } catch (error) {
      console.error('Ошибка обновления статуса:', error);
      res.redirect('/bookings/admin?error=status');
    }
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.bookingsService.remove(id);
      res.redirect('/bookings/admin?success=delete');
    } catch (error) {
      console.error('Ошибка удаления записи:', error);
      res.redirect('/bookings/admin?error=delete');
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
