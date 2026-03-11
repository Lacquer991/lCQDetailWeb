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
} from '@nestjs/common';
import express from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() dto: CreateUserDto, @Res() res: express.Response) {
    try {
      await this.usersService.create(dto);
      res.redirect('/login');
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      res.redirect('/registration?error=true');
    }
  }

  @Post('login')
  async login(
    @Body() body: { email: string; password: string },
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    try {
      const user = await this.usersService.findByEmail(body.email);
      if (user.password !== body.password) {
        return res.redirect('/login?error=true');
      }

      req.session.userId = user.id;
      req.session.userEmail = user.email;

      res.redirect('/');
    } catch {
      res.redirect('/login?error=true');
    }
  }

  @Post('logout')
  logout(@Req() req: express.Request, @Res() res: express.Response) {
    req.session.destroy(() => {
      res.redirect('/');
    });
  }

  @Post('update-email')
  async updateEmail(
    @Body() body: { email: string },
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const userId = req.session.userId;
    if (!userId) return res.redirect('/login');

    try {
      await this.usersService.update(userId, { email: body.email });
      req.session.userEmail = body.email;
      res.redirect('/account');
    } catch (error) {
      console.error('Ошибка обновления email:', error);
      res.redirect('/account?error=true');
    }
  }

  @Post('update-phone')
  async updatePhone(
    @Body() body: { phone: string },
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const userId = req.session.userId;
    if (!userId) return res.redirect('/login');

    try {
      await this.usersService.update(userId, { phone: body.phone });
      res.redirect('/account');
    } catch (error) {
      console.error('Ошибка обновления телефона:', error);
      res.redirect('/account?error=true');
    }
  }

  @Post('update-password')
  async updatePassword(
    @Body() body: { currentPassword: string; newPassword: string },
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const userId = req.session.userId;
    if (!userId) return res.redirect('/login');

    try {
      const user = await this.usersService.findOne(userId);

      if (user.password !== body.currentPassword) {
        return res.redirect('/account?error=password');
      }

      await this.usersService.update(userId, { password: body.newPassword });
      res.redirect('/account');
    } catch (error) {
      console.error('Ошибка обновления пароля:', error);
      res.redirect('/account?error=true');
    }
  }

  @Post('delete-account')
  async deleteAccount(
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    const userId = req.session.userId;
    if (!userId) return res.redirect('/login');

    try {
      await this.usersService.remove(userId);
      req.session.destroy(() => {
        res.redirect('/');
      });
    } catch (error) {
      console.error('Ошибка удаления аккаунта:', error);
      res.redirect('/account?error=true');
    }
  }

  @Get()
  @Render('users/show')
  async findAll() {
    const users = await this.usersService.findAll();
    return { title: 'Пользователи', users, extraStyles: ['users.css'] };
  }

  @Get(':id')
  @Render('users/show')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);
    return { title: 'Пользователь', user, extraStyles: ['users.css'] };
  }

  @Post(':id/update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @Res() res: express.Response,
  ) {
    await this.usersService.update(id, dto);
    res.redirect('/users');
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: express.Request,
    @Res() res: express.Response,
  ) {
    try {
      await this.usersService.remove(id);
      res.redirect('/users');
    } catch (error) {
      console.error('Ошибка удаления пользователя:', error);
      res.redirect('/users?error=true');
    }
  }
}
