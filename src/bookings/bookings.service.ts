import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, service: true, location: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findByUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { service: true, location: true },
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: { user: true, service: true, location: true },
    });
    if (!booking) throw new NotFoundException('Запись не найдена');
    return booking;
  }

  async create(dto: CreateBookingDto) {
    const dateTime = dto.time
      ? new Date(`${dto.date}T${dto.time}`)
      : new Date(dto.date);

    const service = await this.prisma.service.findUnique({
      where: { id: dto.serviceId },
    });

    let price: number | null = null;
    if (service?.price) {
      const parsed = parseFloat(service.price.replace(/[^\d.]/g, ''));
      if (!isNaN(parsed)) price = parsed;
    }

    return this.prisma.booking.create({
      data: {
        date: dateTime,
        carType: dto.carType,
        totalPrice: price,
        user: { connect: { id: dto.userId! } },
        service: { connect: { id: dto.serviceId } },
        location: { connect: { id: dto.locationId } },
      },
      include: { service: true, location: true },
    });
  }

  async updateStatus(id: number, status: string) {
    await this.findOne(id);
    return this.prisma.booking.update({
      where: { id },
      data: { status: status as any },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.booking.delete({ where: { id } });
  }
}
