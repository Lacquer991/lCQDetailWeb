import {
  Body,
  Controller,
  Get,
  Post,
  Render,
  Req,
  Res,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import express from 'express';
import { ConsultationsService } from './consultations.service';
import { CreateConsultationDto } from './dto/create-consultation.dto';

@Controller('consultations')
export class ConsultationsController {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Post()
  async create(
    @Body() dto: CreateConsultationDto,
    @Res() res: express.Response,
  ) {
    try {
      await this.consultationsService.create(dto);
      return res.redirect('/?success=consult');
    } catch (e) {
      console.error('Consultation create error:', e);
      return res.redirect('/?error=true');
    }
  }

  @Get('admin')
  @Render('consultations/show')
  async admin(@Req() req: express.Request) {
    const consultations = await this.consultationsService.findAll();

    const userId = req.session.userId;
    const userEmail = req.session.userEmail;

    return {
      title: 'Заявки на консультацию',
      extraStyles: ['consultationAdminStyle.css'],
      isAuthenticated: !!userId,
      user: userId ? { id: userId, email: userEmail } : null,
      consultations: consultations.map((c) => ({
        ...c,
        createdAtText: new Date(c.createdAt).toLocaleString('ru-RU', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
      })),
    };
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.consultationsService.remove(id);
      return res.redirect('/consultations/admin');
    } catch (e) {
      console.error('Ошибка удаления консультации:', e);
      return res.redirect('/consultations/admin?error=true');
    }
  }
}
