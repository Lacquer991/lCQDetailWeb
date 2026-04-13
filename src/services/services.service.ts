import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { Subject } from 'rxjs';

type ServiceEvent =
  | { type: 'service.created'; data: { id: number; title: string } }
  | { type: 'service.updated'; data: { id: number; title: string } }
  | { type: 'service.deleted'; data: { id: number } };

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  private readonly events$ = new Subject<ServiceEvent>();

  getEvents() {
    return this.events$.asObservable();
  }

  findAll() {
    return this.prisma.service.findMany();
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.service.findMany({
        skip,
        take: limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.service.count(),
    ]);
    console.log('DB HIT: findAllPaginated called');
    return { data, total };
  }

  async findOne(id: number) {
    const service = await this.prisma.service.findUnique({ where: { id } });
    if (!service) throw new NotFoundException('Услуга не найдена');
    return service;
  }

  async findReviewsByService(serviceId: number, page: number, limit: number) {
    await this.findOne(serviceId);

    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.review.findMany({
        where: { serviceId },
        skip,
        take: limit,
        include: { service: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.review.count({ where: { serviceId } }),
    ]);
    return { data, total };
  }

  async findBookingsByService(serviceId: number, page: number, limit: number) {
    await this.findOne(serviceId);

    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        where: { serviceId },
        skip,
        take: limit,
        include: { user: true, service: true, location: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.booking.count({ where: { serviceId } }),
    ]);
    return { data, total };
  }

  async create(dto: CreateServiceDto) {
    const service = await this.prisma.service.create({ data: dto });

    this.events$.next({
      type: 'service.created',
      data: { id: service.id, title: service.title },
    });
    return service;
  }

  async update(id: number, dto: UpdateServiceDto) {
    await this.findOne(id);
    const service = await this.prisma.service.update({
      where: { id },
      data: dto,
    });
    this.events$.next({
      type: 'service.updated',
      data: { id: service.id, title: service.title },
    });
    return service;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.review.deleteMany({ where: { serviceId: id } });
    await this.prisma.booking.deleteMany({ where: { serviceId: id } });
    await this.prisma.service.delete({ where: { id } });

    this.events$.next({
      type: 'service.deleted',
      data: { id },
    });

    return { id };
  }
}
