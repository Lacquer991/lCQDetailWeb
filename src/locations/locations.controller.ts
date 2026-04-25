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
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Get('admin')
  @Render('locations/show')
  async admin(@Req() req: express.Request) {
    const { isAuthenticated, user } = this.getAuthData(req);
    const locations = await this.locationsService.findAll();
    return {
      title: 'Управление локациями',
      extraStyles: ['locationsAdminStyle.css'],
      extraScripts: ['locations/admin.js'],
      isAuthenticated,
      user,
      locations,
    };
  }

  @Post()
  async create(@Body() dto: CreateLocationDto, @Res() res: express.Response) {
    try {
      await this.locationsService.create(dto);
      res.redirect('/locations/admin');
    } catch (error) {
      console.error('Ошибка создания локации:', error);
      res.redirect('/locations/admin?error=true');
    }
  }

  @Post(':id/update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLocationDto,
    @Res() res: express.Response,
  ) {
    try {
      await this.locationsService.update(id, dto);
      res.redirect('/locations/admin');
    } catch (error) {
      console.error('Ошибка обновления локации:', error);
      res.redirect('/locations/admin?error=true');
    }
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: express.Response,
  ) {
    try {
      await this.locationsService.remove(id);
      res.redirect('/locations/admin');
    } catch (error) {
      console.error('Ошибка удаления локации:', error);
      res.redirect('/locations/admin?error=true');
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
