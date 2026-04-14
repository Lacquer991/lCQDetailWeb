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

  async findOne(id: number) {
    const service = await this.prisma.service.findUnique({ where: { id } });
    if (!service) throw new NotFoundException('Услуга не найдена');
    return service;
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
    await this.prisma.service.delete({ where: { id } });

    this.events$.next({
      type: 'service.deleted',
      data: { id },
    });

    return { id };
  }
}
