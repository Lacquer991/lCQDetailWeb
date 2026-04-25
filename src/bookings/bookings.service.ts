import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  private async validateRelations(dto: {
    serviceId?: number;
    locationId?: number;
    userId?: number;
  }) {
    if (dto.serviceId) {
      const service = await this.prisma.service.findUnique({
        where: { id: dto.serviceId },
      });
      if (!service) {
        throw new NotFoundException(
          `Service with ID ${dto.serviceId} not found`,
        );
      }
    }

    if (dto.locationId) {
      const location = await this.prisma.location.findUnique({
        where: { id: dto.locationId },
      });
      if (!location) {
        throw new NotFoundException(
          `Location with ID ${dto.locationId} not found`,
        );
      }
    }

    if (dto.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: dto.userId },
      });
      if (!user) {
        throw new NotFoundException(`User with ID ${dto.userId} not found`);
      }
    }
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, service: true, location: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        skip,
        take: limit,
        include: { user: true, service: true, location: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.booking.count(),
    ]);

    return { data, total };
  }

  findByUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { service: true, location: true },
      orderBy: { date: 'desc' },
    });
  }

  async findByUserPaginated(userId: number, page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        where: { userId },
        skip,
        take: limit,
        include: { service: true, location: true, user: true },
        orderBy: { date: 'desc' },
      }),
      this.prisma.booking.count({ where: { userId } }),
    ]);

    return { data, total };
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
    await this.validateRelations(dto);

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
      include: { service: true, location: true, user: true },
    });
  }

  async update(id: number, dto: UpdateBookingDto) {
    await this.findOne(id);

    await this.validateRelations(dto);

    const data: Prisma.BookingUpdateInput = {};

    if (dto.date) {
      data.date = dto.time
        ? new Date(`${dto.date}T${dto.time}`)
        : new Date(dto.date);
    }
    if (dto.carType) {
      data.carType = dto.carType;
    }
    if (dto.serviceId) {
      data.service = { connect: { id: dto.serviceId } };
    }
    if (dto.locationId) {
      data.location = { connect: { id: dto.locationId } };
    }
    if (dto.userId) {
      data.user = { connect: { id: dto.userId } };
    }

    return this.prisma.booking.update({
      where: { id },
      data,
      include: { service: true, location: true, user: true },
    });
  }

  async updateStatus(id: number, status: string) {
    await this.findOne(id);
    return this.prisma.booking.update({
      where: { id },
      data: { status: status as BookingStatus },
      include: { service: true, location: true, user: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.booking.delete({ where: { id } });
  }
}
